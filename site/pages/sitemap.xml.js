import { promises as fs } from 'fs';
import path from 'path';
import grayMatter from 'gray-matter';

const SITE_URL = 'https://www.thekirkconcept.com';

// Public, indexable pages. Form/intake pages (contact questionnaires) and
// API routes are intentionally excluded. Blog posts are added automatically
// below from pages/blog, so new daily posts appear without editing this file.
const STATIC_ROUTES = [
	'',
	'/blog',
	'/get-started',
	'/testimonials',
	'/contact',
	'/services',
	'/services/branding',
	'/services/website-development',
	'/services/software-development',
	'/services/logo-design',
	'/services/consulting',
	'/services/content-writing',
	'/services/video-production',
	'/services/design-systems',
	'/services/launch',
	'/case-study',
	'/case-study/fng',
	'/case-study/pff',
	'/case-study/svvc',
];

const escapeXml = (value) =>
	String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

const toLastMod = (date) => {
	const parsed = new Date(date);
	return Number.isNaN(parsed.getTime())
		? null
		: parsed.toISOString().slice(0, 10);
};

const buildSitemap = (entries) => {
	const urls = entries
		.map(({ loc, lastmod }) => {
			const lines = [`\t\t<loc>${escapeXml(loc)}</loc>`];
			if (lastmod) {
				lines.push(`\t\t<lastmod>${lastmod}</lastmod>`);
			}
			return `\t<url>\n${lines.join('\n')}\n\t</url>`;
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

const Sitemap = () => null;

export default Sitemap;

export const getServerSideProps = async ({ res }) => {
	const postsDirectory = path.join(process.cwd(), 'pages/blog');
	const filenames = await fs.readdir(postsDirectory);

	const posts = await Promise.all(
		filenames
			.filter((filename) => filename.endsWith('.mdx'))
			.map(async (filename) => {
				const content = await fs.readFile(
					path.join(postsDirectory, filename),
					'utf8'
				);
				const { data } = grayMatter(content);
				return {
					loc: `${SITE_URL}/blog/${filename.replace(/\.mdx$/, '')}`,
					lastmod: toLastMod(data.date),
				};
			})
	);

	posts.sort((a, b) => (b.lastmod || '').localeCompare(a.lastmod || ''));

	const entries = [
		...STATIC_ROUTES.map((route) => ({ loc: `${SITE_URL}${route}` })),
		...posts,
	];

	res.setHeader('Content-Type', 'application/xml; charset=utf-8');
	res.setHeader(
		'Cache-Control',
		'public, s-maxage=3600, stale-while-revalidate=86400'
	);
	res.write(buildSitemap(entries));
	res.end();

	return { props: {} };
};
