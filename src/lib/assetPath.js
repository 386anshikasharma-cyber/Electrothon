const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefix a public asset path with NEXT_PUBLIC_BASE_PATH when configured.
 * @param {string} path
 * @returns {string}
 */
export function assetPath(path) {
  if (!path) return BASE_PATH;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
