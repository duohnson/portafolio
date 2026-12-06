declare module 'virtual:project-metadata' {
  import type { ProjectType } from './projectTypes';

  export const projectMetadata: {
    type: ProjectType;
    slug: string;
    platform: string;
    title: string;
    description: string;
    tags: string[];
    website?: string;
    repository?: string;
  }[];
}
