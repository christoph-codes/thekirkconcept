import Link from 'next/link';
import Page from '../../templates/Page';
import styles from '../../styles/WebsiteLaunch.module.scss';

const email = 'hello@thekirkconcept.com';
const inquiry = `mailto:${email}?subject=${encodeURIComponent(
	'Launch inquiry'
)}&body=${encodeURIComponent(
	'Hi TKC, I’m interested in the Launch service.\n\nBusiness name:\nWhat we do:\nWhat I want visitors to do:\nMy domain, if I have one:\n'
)}`;

const included = [
	'One custom page designed around your business and built for mobile',
	'Starter copy based on what you tell us, with one round of revisions before launch',
	'One inquiry form or a link to your existing booking tool',
	'Page title and description for search, plus connection to your domain',
	'Managed hosting, HTTPS, uptime monitoring, and fixes for included site functionality',
];

const steps = [
	[
		'Tell us about your business',
		'Send a few details about what you do and what you want visitors to do. We’ll confirm fit, scope, and a target launch date before you commit.',
	],
	[
		'Review your site',
		'We’ll send you a private preview. Gather your feedback in one round, and we’ll apply it before you sign off.',
	],
	[
		'Go live on your domain',
		'We connect your domain, test your site, and start your monthly billing when it goes live.',
	],
];

const questions = [
	[
		'Why would I pay for this if I can build a site myself?',
		'If you have the time and want to build your own site, a website builder can be a good fit. With Launch, you tell us about your business, review the design, and approve it. We handle the layout, setup, domain connection, and hosting.',
	],
	[
		'Will it look like a template?',
		'We design the layout, typography, colors, and calls to action around your business. You review the actual site before it goes live.',
	],
	[
		'What if I don’t have a logo or copy yet?',
		'Tell us what you sell, who you serve, and how customers should reach you. We can start with your business name and draft the page copy from your answers. Logo design, photography, and a full brand identity can be quoted separately.',
	],
	[
		'Is one page enough?',
		'One page can explain your service, show examples of your work, and give visitors a clear way to contact you. If you need multiple service pages, ecommerce, or custom booking, we can scope those separately.',
	],
	[
		'Do I need to buy a domain first?',
		'You can inquire before buying a domain. If you already have one, we can connect it. The domain stays in your account and you pay your registrar directly for registration and renewal.',
	],
	[
		'How soon can my site go live?',
		'We’ll confirm a target launch date based on our availability, your content, and domain access. Timing also depends on when we receive feedback and approval.',
	],
	[
		'What if I need changes after launch?',
		'Hosting covers keeping the agreed site working. Send us your request for a content update, a new page, or a feature. We’ll give you a separate price and timeline before work starts.',
	],
	[
		'What am I committing to?',
		'You’ll pay $49 a month for the first 12 months, starting at launch. That’s $588 total. Managed hosting then continues at $29 per month on a month-to-month basis. We’ll share the agreement, including cancellation and handoff terms, before you commit.',
	],
];

export default function Launch() {
	return (
		<Page
			title="Launch | The Kirk Concept"
			description="Get a custom small business website built and hosted by The Kirk Concept for $49 a month for the first 12 months, with $0 upfront."
			className={styles.page}
		>
			<section className={styles.hero}>
				<div className={styles.wrap}>
					<div className={styles.heroContent}>
						<p className={styles.wordmark}>
							<span>Launch</span>
						</p>
						<h1>Your first website. Built for your business.</h1>
						<p>
							Give people a place to see what you do and take the
							next step. We’ll design your site, connect it to
							your domain, and handle the hosting.
						</p>
						<a className={styles.button} href="#pricing">
							See pricing
						</a>
					</div>
				</div>
			</section>

			<section
				className={styles.section}
				id="pricing"
				aria-labelledby="pricing-title"
			>
				<div className={`${styles.wrap} ${styles.pricing}`}>
					<div>
						<h2 id="pricing-title">What’s included</h2>
						<ul>
							{included.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>
					<div className={styles.priceCard}>
						<p className={styles.eyebrow}>
							Custom one-page website
						</p>
						<p className={styles.price}>
							<strong>$49</strong> / month
						</p>
						<p>
							<strong>$0 upfront.</strong> 12 monthly payments
							starting at launch ($588 total). Then $29/month for
							managed hosting.
						</p>
						<a className={styles.button} href="#start">
							Start my website
						</a>
						<p className={styles.note}>
							Domain registration and renewal are paid separately.
							Additional work is quoted for your approval.
						</p>
					</div>
				</div>
			</section>

			<section
				className={`${styles.section} ${styles.muted}`}
				aria-labelledby="process-title"
			>
				<div className={styles.wrap}>
					<h2 id="process-title">From introduction to launch</h2>
					<ol className={styles.steps}>
						{steps.map(([title, copy]) => (
							<li key={title}>
								<h3>{title}</h3>
								<p>{copy}</p>
							</li>
						))}
					</ol>
					<Link legacyBehavior href="/services/website-development">
						<a className={styles.textLink}>
							See examples of our website work
						</a>
					</Link>
				</div>
			</section>

			<section
				className={styles.section}
				aria-labelledby="questions-title"
			>
				<div className={styles.wrap}>
					<h2 id="questions-title">Questions before you start</h2>
					{questions.map(([question, answer]) => (
						<details className={styles.question} key={question}>
							<summary>{question}</summary>
							<p>{answer}</p>
						</details>
					))}
				</div>
			</section>

			<section
				className={styles.hero}
				id="start"
				aria-labelledby="start-title"
			>
				<div className={styles.wrap}>
					<h2 id="start-title">Tell us what you’re building.</h2>
					<p>
						Share your business name, what you do, and what the
						website should help customers do. We’ll reply to confirm
						whether Launch fits and walk you through the next step.
						Sending an inquiry is free.
					</p>
					<a className={styles.button} href={inquiry}>
						Email us to get started
					</a>
					<p className={styles.note}>
						You can also write directly to{' '}
						<a href={`mailto:${email}`}>{email}</a>.
					</p>
				</div>
			</section>
		</Page>
	);
}
