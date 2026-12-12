import { lazy, type ComponentType } from 'react';
import type { ProjectWriteupProps } from './ProjectWriteup';
import { projectTypes, type ProjectType } from './projectTypes';
import { projectMetadata } from 'virtual:project-metadata';

export { projectTypes, type ProjectType };

type ProjectMetadata = {
  platform: string;
  title: string;
  description: string;
  tags: string[];
  website?: string;
  repository?: string;
};

export type Project = ProjectMetadata & {
  slug: string;
  type: ProjectType;
  Writeup: ComponentType<ProjectWriteupProps>;
  screenshots: { name: string; src: string }[];
};

const writeupModules = import.meta.glob<{ default: ComponentType<ProjectWriteupProps> }>(
  '../content/*/*/index.tsx',
);
const screenshotFiles = import.meta.glob('../content/*/*/screenshots/*.{png,jpg,jpeg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const projects: Project[] = projectMetadata.map(({ type, slug, ...metadata }) => {
  const screenshotDirectory = `../content/${type}/${slug}/screenshots/`;
  const screenshots = Object.entries(screenshotFiles)
    .filter(([imagePath]) => imagePath.startsWith(screenshotDirectory))
    .map(([imagePath, src]) => ({ name: imagePath.split('/').at(-1) ?? '', src }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  return {
    ...metadata,
    slug,
    type: type as ProjectType,
    Writeup: lazy(writeupModules[`../content/${type}/${slug}/index.tsx`]),
    screenshots,
  };
});
