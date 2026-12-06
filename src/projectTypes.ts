export const projectTypes = [
  { id: 'pentesting', label: 'Pentesting' },
  { id: 'soc-analysis', label: 'SOC Analysis' },
  { id: 'web-development', label: 'Web Development' },
  { id: 'networking', label: 'Networking' },
] as const;

export type ProjectType = (typeof projectTypes)[number]['id'];
