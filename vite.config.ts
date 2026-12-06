import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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

function projectEntries(): ProjectEntry[] {
  return projectTypes.flatMap(({ id }) => {
    const categoryDirectory = path.join(contentRoot, id);
    if (!existsSync(categoryDirectory)) return [];
    return readdirSync(categoryDirectory, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && existsSync(path.join(categoryDirectory, entry.name, 'project.json')))
      .map((entry) => {
        const slug = entry.name;
        const metadataPath = path.join(categoryDirectory, slug, 'project.json');
        const metadata = JSON.parse(readFileSync(metadataPath, 'utf8')) as Record<string, unknown>;
        if (!existsSync(path.join(categoryDirectory, slug, 'index.tsx'))) {
          throw new Error(`Missing React writeup page in ${path.join(categoryDirectory, slug, 'index.tsx')}`);
        }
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
        if (!file.startsWith(contentRoot)) return;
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
