import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as ts from 'typescript';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { projectTypes } from './src/projectTypes';

const contentRoot = fileURLToPath(new URL('./content/', import.meta.url));
const metadataModuleId = 'virtual:project-metadata';
const resolvedMetadataModuleId = `\0${metadataModuleId}`;

type ProjectEntry = {
  type: string;
  slug: string;
  metadata: Record<string, unknown>;
};

function readLiteral(node: ts.Expression): unknown {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map((element) => readLiteral(element as ts.Expression));
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(node.properties.map((property) => {
      if (!ts.isPropertyAssignment(property)) throw new Error('Project metadata must use plain key/value fields.');
      const key = property.name;
      const name = ts.isIdentifier(key) || ts.isStringLiteral(key) ? key.text : undefined;
      if (!name) throw new Error('Project metadata fields must use simple names.');
      return [name, readLiteral(property.initializer)];
    }));
  }
  throw new Error('Project metadata must contain only strings, booleans, arrays, and plain objects.');
}

function projectEntries(): ProjectEntry[] {
  return projectTypes.flatMap(({ id }) => {
    const categoryDirectory = path.join(contentRoot, id);
    if (!existsSync(categoryDirectory)) return [];
    return readdirSync(categoryDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.tsx'))
      .map((entry) => {
        const slug = entry.name.slice(0, -4);
        const sourcePath = path.join(categoryDirectory, entry.name);
        const source = ts.createSourceFile(sourcePath, ts.sys.readFile(sourcePath) ?? '', ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
        let metadata: Record<string, unknown> | undefined;
        for (const statement of source.statements) {
          if (!ts.isVariableStatement(statement)) continue;
          const isExported = statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
          if (!isExported) continue;
          const declaration = statement.declarationList.declarations.find((item) => ts.isIdentifier(item.name) && item.name.text === 'project');
          if (declaration?.initializer) metadata = readLiteral(declaration.initializer) as Record<string, unknown>;
        }
        if (!metadata) throw new Error(`Missing exported project metadata in ${sourcePath}`);
        return { type: id, slug, metadata };
      });
  });
}

function projectRouteFiles(): string[] {
  return projectEntries().map(({ type, slug }) => `content/${type}/${slug}/index.html`);
}

function generateContentPages(): Plugin {
  return {
    name: 'generate-content-pages',
    resolveId(id) {
      if (id === metadataModuleId) return resolvedMetadataModuleId;
    },
    load(id) {
      if (id === resolvedMetadataModuleId) {
        const projects = projectEntries().map(({ type, slug, metadata }) => ({ type, slug, ...metadata }));
        return `export const projectMetadata = ${JSON.stringify(projects)};`;
      }
    },
    configureServer(server) {
      const refreshContent = (file: string) => {
        if (!file.startsWith(contentRoot) || !file.endsWith('.tsx')) return;
        const module = server.moduleGraph.getModuleById(resolvedMetadataModuleId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.add(contentRoot);
      server.watcher.on('add', refreshContent);
      server.watcher.on('change', refreshContent);
      server.watcher.on('unlink', refreshContent);
    },
    enforce: 'post',
    generateBundle(_options, bundle) {
      const indexPage = bundle['index.html'];
      if (!indexPage || indexPage.type !== 'asset') {
        throw new Error('Could not find the built index.html for content routes.');
      }

      const routes = new Set([
        'content/index.html',
        ...projectTypes.map(({ id }) => `content/${id}/index.html`),
        ...projectRouteFiles(),
      ]);

      for (const fileName of routes) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: indexPage.source,
        });
      }
    },
  };
}

export default defineConfig({
  publicDir: false,
  plugins: [react(), generateContentPages()],
});
