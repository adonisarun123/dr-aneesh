import { doctorFullName, getDoctor, getPublishedGuides, siteUrl } from "@/lib/content";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS feed of medically reviewed patient guides (drafts are excluded). */
export async function GET() {
  const [guides, doctor] = await Promise.all([getPublishedGuides(), getDoctor()]);
  const base = siteUrl();
  const name = doctorFullName(doctor);
  const items = guides
    .map(
      (g) => `    <item>
      <title>${esc(g.title)}</title>
      <link>${base}/guides/${g.slug}</link>
      <guid isPermaLink="true">${base}/guides/${g.slug}</guid>
      <description>${esc(g.description)}</description>
      ${g.publishedAt ? `<pubDate>${new Date(g.publishedAt).toUTCString()}</pubDate>` : ""}
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`Patient Guides | ${name}`)}</title>
    <link>${base}/guides</link>
    <atom:link href="${base}/guides/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(`Patient guides on spine and joint health from ${name}, ${doctor.role}.`)}</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
