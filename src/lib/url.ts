export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function faviconUrl(url: string, size = 32): string {
  return `https://www.google.com/s2/favicons?domain=${hostname(url)}&sz=${size}`;
}
