# The Kirk Concept website

Use Node.js 22 LTS and npm. From the `site` directory run:

```sh
npm ci
npm run dev
```

Open [the local TKC Launch page](http://localhost:3000/services/website-launch).
The marketing pages and blog run locally without credentials. The site's email
form API routes require their configured SendGrid API key to send messages.

Run `npm run build` to verify a production build, then `npm start` to serve it locally.
