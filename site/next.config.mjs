import createMDX from '@next/mdx';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';

const withMDX = createMDX({
	options: {
		remarkPlugins: [
			remarkFrontmatter,
			[remarkMdxFrontmatter, { name: 'frontMatter' }],
		],
	},
});

export default withMDX({
	pageExtensions: ['js', 'jsx', 'mdx'],
	eslint: { ignoreDuringBuilds: true },
	async redirects() {
		return [
			{
				source: '/launch',
				destination: '/services/launch',
				permanent: true,
			},
			{
				source: '/services/website-launch',
				destination: '/services/launch',
				permanent: true,
			},
		];
	},
});
