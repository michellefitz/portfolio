export type SubstackPost = {
  title: string;
  link: string;
  date: string;
  coverImage: string | null;
};

export async function getSubstackPosts(): Promise<SubstackPost[]> {
  try {
    const res = await fetch("https://shelliefitzpatrick.substack.com/feed", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const xml = await res.text();
    return parseRSS(xml);
  } catch {
    return [];
  }
}

function parseRSS(xml: string): SubstackPost[] {
  const items: SubstackPost[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1];

    const title = extractTag(itemXml, "title");
    const link = extractTag(itemXml, "link");
    const pubDate = extractTag(itemXml, "pubDate");

    // Extract cover image from enclosure or media:content
    let coverImage: string | null = null;
    const enclosureMatch = itemXml.match(/<enclosure[^>]+url="([^"]+)"[^>]*type="image/);
    if (enclosureMatch) {
      coverImage = enclosureMatch[1];
    } else {
      const mediaMatch = itemXml.match(/<media:content[^>]+url="([^"]+)"/);
      if (mediaMatch) {
        coverImage = mediaMatch[1];
      } else {
        // Fall back to first image in content
        const contentMatch = itemXml.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/);
        if (contentMatch) {
          const imgMatch = contentMatch[1].match(/<img[^>]+src="([^"]+)"/);
          if (imgMatch) {
            coverImage = imgMatch[1];
          }
        }
      }
    }

    if (title && link) {
      items.push({
        title,
        link,
        date: pubDate
          ? new Date(pubDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
            })
          : "",
        coverImage,
      });
    }
  }

  return items;
}

function extractTag(xml: string, tag: string): string {
  // Handle CDATA sections
  const cdataMatch = xml.match(
    new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`)
  );
  if (cdataMatch) return cdataMatch[1].trim();

  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
  return match ? match[1].trim() : "";
}
