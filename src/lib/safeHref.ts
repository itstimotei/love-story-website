/** Resolve links from saved invitation content while allowing normal relative links. */
export function safeHref(value: string | undefined): string | undefined {
  const href = value?.trim();
  if (!href) return undefined;
  try {
    const url = new URL(href, "https://wedding-studio.invalid");
    if (url.protocol === "https:" || url.protocol === "http:") return href;
  } catch {
    return undefined;
  }
}
