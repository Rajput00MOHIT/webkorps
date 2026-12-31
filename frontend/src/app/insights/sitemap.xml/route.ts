import { listBlogs } from '@/lib/cms/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const blogs = listBlogs(true);
  const urls = [
    `<url><loc>https://www.webkorps.com/insights</loc></url>`,
    ...blogs.map((b) => `<url><loc>https://www.webkorps.com/insights/${b.slug}</loc></url>`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
