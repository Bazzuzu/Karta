/**
 * Single configuration source for the public AI context file URL (ADR-0016).
 *
 * To switch from the temporary GitHub Pages path to a custom domain or cleaner
 * filename (e.g. https://karta.lexkonovalov.com/{slug}.txt or /{slug}/menu.txt),
 * update the defaults below OR set these env vars at build time:
 *   NEXT_PUBLIC_CONTEXT_BASE_URL=https://karta.lexkonovalov.com
 *   NEXT_PUBLIC_CONTEXT_PATH_TEMPLATE=/{slug}.txt
 *
 * Note: The Next.js static export always keeps generating /{slug}/llms.txt
 * as the permanent GEO endpoint.
 */

const DEFAULT_CONTEXT_BASE_URL = "https://bazzuzu.github.io/Karta";
const DEFAULT_CONTEXT_PATH_TEMPLATE = "/{slug}/llms.txt";

export const CONTEXT_BASE_URL = (
  process.env.NEXT_PUBLIC_CONTEXT_BASE_URL ?? DEFAULT_CONTEXT_BASE_URL
).replace(/\/+$/, "");

export const CONTEXT_PATH_TEMPLATE =
  process.env.NEXT_PUBLIC_CONTEXT_PATH_TEMPLATE ?? DEFAULT_CONTEXT_PATH_TEMPLATE;

export function buildContextFileUrl(slug: string): string {
  const rawPath = CONTEXT_PATH_TEMPLATE.replaceAll("{slug}", slug);
  const normalizedPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  return `${CONTEXT_BASE_URL}${normalizedPath}`;
}
