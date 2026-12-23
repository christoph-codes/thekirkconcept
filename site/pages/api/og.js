import { ImageResponse } from 'next/og';

export const config = {
	runtime: 'edge',
};

// Generates a unique, branded 1200x630 share image per blog post so every
// post has its own relevant thumbnail on X, Facebook, and other link cards.
// Usage: /api/og?title=<encoded post title>&kicker=<encoded category>
export default function handler(req) {
	const { searchParams } = new URL(req.url);
	const title =
		searchParams.get('title') || 'The Kirk Concept — Brand Dominance for SMBs';
	const kicker = searchParams.get('kicker') || 'The Kirk Concept Blog';

	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					backgroundColor: '#0a0a0c',
					color: '#f5f5f0',
					padding: '64px 72px',
					fontFamily: 'sans-serif',
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: '16px',
					}}
				>
					<div
						style={{
							width: '56px',
							height: '8px',
							backgroundColor: '#a3e635',
						}}
					/>
					<div
						style={{
							fontSize: '26px',
							letterSpacing: '4px',
							textTransform: 'uppercase',
							color: '#a3e635',
						}}
					>
						{kicker}
					</div>
				</div>
				<div
					style={{
						fontSize: title.length > 70 ? '58px' : '68px',
						fontWeight: 800,
						lineHeight: 1.12,
						maxWidth: '980px',
					}}
				>
					{title}
				</div>
				<div
					style={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center',
						fontSize: '28px',
					}}
				>
					<div style={{ color: '#a3e635', letterSpacing: '3px' }}>
						THE KIRK CONCEPT
					</div>
					<div style={{ color: '#c9c9c2' }}>thekirkconcept.com</div>
				</div>
			</div>
		),
		{
			width: 1200,
			height: 630,
		}
	);
}
