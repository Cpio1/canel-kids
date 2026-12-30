/** Root-relative URL of a public/ file (the site is served from the domain root). */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return path.startsWith("/") ? path : `/${path}`;
}
