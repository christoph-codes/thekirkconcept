import { launchFields } from '../../utilities/launchFields';

export const config = { api: { bodyParser: { sizeLimit: '24kb' } } };

export default async function launchInquiry(req, res) {
	if (req.method !== 'POST') {
		res.setHeader('Allow', 'POST');
		return res.status(405).json({ error: 'Method not allowed.' });
	}

	if (
		!req.headers['content-type']?.startsWith('application/json') ||
		req.headers['sec-fetch-site'] === 'cross-site'
	) {
		return res.status(400).json({ error: 'Invalid submission.' });
	}

	const data = req.body;
	if (!data || typeof data !== 'object' || Array.isArray(data)) {
		return res.status(400).json({ error: 'Invalid submission.' });
	}
	if (data.fax) return res.status(400).json({ error: 'Invalid submission.' });

	const sections = [];
	for (const field of launchFields) {
		const raw = data[field.name];
		const value = typeof raw === 'string' ? raw.trim() : '';
		if (
			(raw != null && typeof raw !== 'string') ||
			(field.required && !value) ||
			value.length > (field.maxLength ?? 100) ||
			(field.options && !field.options.includes(value)) ||
			(field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
		) {
			return res
				.status(400)
				.json({ error: 'Check the inquiry fields and try again.' });
		}

		// Keep user text literal so it cannot add mentions or change issue formatting.
		const literal = (value || 'Not provided')
			.split(/\r\n?|\n/)
			.map((line) => '    ' + line)
			.join('\n');
		sections.push('### ' + field.label + '\n\n' + literal);
	}

	const repository = process.env.LAUNCH_GITHUB_REPOSITORY;
	const token = process.env.LAUNCH_GITHUB_TOKEN;
	const unavailable = () =>
		res
			.status(503)
			.json({ error: 'Inquiry submission is temporarily unavailable.' });
	if (!token || !/^[\w-]+\/[\w.-]+$/.test(repository ?? ''))
		return unavailable();

	const url = 'https://api.github.com/repos/' + repository;
	const headers = {
		Authorization: 'Bearer ' + token,
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
	};

	try {
		const signal = AbortSignal.timeout(10000);
		const check = await fetch(url, {
			headers,
			signal,
			redirect: 'error',
			cache: 'no-store',
		});
		if (!check.ok) return unavailable();
		const target = await check.json();
		if (target.visibility !== 'private' || target.has_issues !== true)
			return unavailable();

		const issue = await fetch(url + '/issues', {
			method: 'POST',
			headers: { ...headers, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				title: 'New Launch inquiry',
				body: sections.join('\n\n'),
			}),
			signal,
			redirect: 'error',
		});
		if (issue.status !== 201) return unavailable();
		return res.status(201).json({ submitted: true });
	} catch {
		return unavailable();
	}
}
