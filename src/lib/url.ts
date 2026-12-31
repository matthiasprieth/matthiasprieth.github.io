/** True for absolute web links that should open in a new tab. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
