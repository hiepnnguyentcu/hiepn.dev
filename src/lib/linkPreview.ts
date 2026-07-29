export type LinkPreviewMeta = {
  title: string;
  description?: string;
  image?: string;
  siteName: string;
};

function extractMeta(html: string, prop: string): string | undefined {
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']`,
      "i",
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`,
      "i",
    ),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) return match[1].trim();
  }
  return undefined;
}

function extractTitle(html: string): string | undefined {
  return html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
}

function hostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export async function fetchLinkPreview(url: string): Promise<LinkPreviewMeta> {
  const fallback: LinkPreviewMeta = { title: hostname(url), siteName: hostname(url) };
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; LinkPreviewBot/1.0; +https://hiepndev.com)",
      },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return fallback;

    const html = await res.text();
    const title = extractMeta(html, "og:title") || extractTitle(html) || fallback.title;
    const description =
      extractMeta(html, "og:description") || extractMeta(html, "description");
    let image = extractMeta(html, "og:image");
    if (image) {
      try {
        image = new URL(image, url).toString();
      } catch {
        image = undefined;
      }
    }
    const siteName = extractMeta(html, "og:site_name") || fallback.siteName;

    return { title, description, image, siteName };
  } catch {
    return fallback;
  }
}
