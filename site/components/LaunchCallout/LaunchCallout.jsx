import Link from 'next/link';
import Section from '../Section';
import styles from './LaunchCallout.module.scss';

export default function LaunchCallout() {
	return (
		<Section aria-labelledby="launch-callout-title">
			<div className={styles.panel}>
				<div className={styles.copy}>
					<p className={styles.label}>Launch</p>
					<h2 id="launch-callout-title">
						Your first website, built for you.
					</h2>
					<p>
						Get a custom one-page site for your business. We design
						it, connect your domain, and manage the hosting.
					</p>
					<Link className={styles.cta} href="/services/launch">
						Explore Launch <span aria-hidden="true">→</span>
					</Link>
				</div>
				<div className={styles.offer}>
					<p className={styles.upfront}>$0 upfront</p>
					<p className={styles.price}>
						<strong>$73.50</strong> / month
					</p>
					<p className={styles.terms}>
						12 payments starting at launch.
						<br />
						Then $29/month for managed hosting.
					</p>
				</div>
			</div>
		</Section>
	);
}
