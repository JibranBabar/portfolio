export function shouldOpenExternally(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
