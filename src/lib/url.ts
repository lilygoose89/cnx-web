/** Prefix an in-site path with Astro's base. External and hash-only links pass through. */
export function u(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL;
  const hashAt = path.indexOf('#');
  const before = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : path.slice(hashAt);
  const bare = before.replace(/^\//, '');
  return `${base}${bare}${hash}`;
}

export function isHere(pathname: string, href: string): boolean {
  const norm = (value: string) => {
    if (value === '/') return '/';
    return value.endsWith('/') ? value : `${value}/`;
  };
  return norm(pathname) === norm(href);
}
