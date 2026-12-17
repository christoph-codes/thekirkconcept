import { useRef, useState } from 'react';
import Input, { Dropdown, TextArea } from '../Input';
import { launchFields } from '../../utilities/launchFields';
import styles from '../../styles/WebsiteLaunch.module.scss';

export default function LaunchForm() {
	const submitting = useRef(false);
	const [status, setStatus] = useState('idle');

	async function submit(event) {
		event.preventDefault();
		if (submitting.current || status === 'success') return;
		submitting.current = true;
		setStatus('pending');

		try {
			const response = await fetch('/api/launch-inquiry', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(
					Object.fromEntries(new FormData(event.currentTarget))
				),
			});
			setStatus(response.ok ? 'success' : 'error');
		} catch {
			setStatus('error');
		} finally {
			submitting.current = false;
		}
	}

	return (
		<>
			{status === 'success' && (
				<p role="status">
					Thanks! We received your Launch inquiry and will follow up
					by email.
				</p>
			)}
			<form
				onSubmit={submit}
				hidden={status === 'success'}
				aria-busy={status === 'pending'}
			>
				<p>Fields marked optional can be left blank.</p>
				<div className={styles.intakeGrid}>
					{launchFields.map(
						({
							label,
							name,
							multiline,
							options,
							...attributes
						}) => {
							const field = {
								...attributes,
								id: name,
								name,
								label: attributes.required
									? label
									: label + ' (optional)',
							};
							return (
								<div
									key={name}
									className={
										multiline
											? styles.intakeWide
											: undefined
									}
								>
									{options ? (
										<Dropdown {...field} defaultValue="">
											<option value="" disabled>
												Select an option
											</option>
											{options.map((option) => (
												<option key={option}>
													{option}
												</option>
											))}
										</Dropdown>
									) : multiline ? (
										<TextArea {...field} rows={3} />
									) : (
										<Input {...field} />
									)}
								</div>
							);
						}
					)}
				</div>
				<div hidden>
					<input name="fax" tabIndex={-1} autoComplete="off" />
				</div>
				<p>
					Please leave passwords, payment details, and account
					credentials out of this form.
				</p>
				<button
					type="submit"
					className={styles.button}
					disabled={status === 'pending'}
				>
					{status === 'pending' ? 'Sending…' : 'Send Launch inquiry'}
				</button>
				{status === 'error' && (
					<p role="alert">
						We couldn’t send your inquiry. Your details are still
						here. Please try again.
					</p>
				)}
			</form>
		</>
	);
}
