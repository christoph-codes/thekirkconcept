# The Kirk Concept website

Use Node.js 22 LTS and npm. From the `site` directory run:

```sh
npm ci
npm run dev
```

Open [the local Launch page](http://localhost:3000/services/launch).
The marketing pages and blog run locally without credentials. The site's email
form API routes require their configured SendGrid API key to send messages.

Run `npm run build` to verify a production build, then `npm start` to serve it locally.

## Launch intake

Set `LAUNCH_GITHUB_REPOSITORY` to an issues-enabled private repository in
`owner/name` format. Set `LAUNCH_GITHUB_TOKEN` to a fine-grained GitHub token
with Issues write access scoped to that repository. Set both as server-side
environment variables in the deployment environment or in `.env.local` for
local testing. Use a private test repository for preview submissions.

The API checks repository visibility before creating an issue.
