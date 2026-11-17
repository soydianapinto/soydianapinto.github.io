import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
	const base = site?.href ?? 'https://soydianapinto.com/';
	const urls = ['', 'creator', 'engineering/'].map((path) => new URL(path, base).href);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `	<url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
