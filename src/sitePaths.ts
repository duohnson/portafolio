const basePath = import.meta.env.BASE_URL;

export function siteHref(path = ''): string {
  return `${basePath}${path.replace(/^\/+/, '')}`;
}

export function routePath(pathname: string): string {
  if (basePath === '/') return pathname;
  const prefix = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname;
}
