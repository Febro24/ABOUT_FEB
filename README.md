# Feba Roy · Portfolio

Next.js App Router, TypeScript, Tailwind, GSAP ScrollTrigger, Lenis, Three.js and Canvas. The site bundles Manrope and Instrument Serif locally.

## Run locally

Use Node 22 with npm. From this directory run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview run `npm run build` followed by `npm start`. Use `npm.cmd` in Windows PowerShell if script execution is restricted. Stop the running preview before rebuilding.

## Content and privacy

Edit `app/data.ts` to update identity, links, photos, education, roles, awards, skills, featured projects and archive. Tags are indexes into the filters array. The first four visual studies use the corresponding diagrams in `app/interactive.tsx`. Each additional archive row links to a public repository, except Bloom, which links to the LinkedIn profile where the team shared it. Public sources include [Febro24](https://github.com/Febro24), [Feba’s activity](https://in.linkedin.com/in/febaroy) and the [EmoDraw demo](https://www.linkedin.com/posts/febaroy_ai-computervision-opencv-activity-7341852661102571520-uiJN). Engagement figures are rounded down from a public snapshot.

The public PDF has the phone number removed and project links corrected. Keep original files outside the public folder. The 1600 × 1200 hero uses a hand-traced mask in `public/profile.svg`. Update that outline if you change the portrait. Only the hero and About portraits are included in the public build.

## Contact

Copy `.env.example` to `.env.local`. Set these server variables.

- `SITE_URL` is the absolute public origin without a trailing slash. Use http://localhost:3000 locally.
- `RESEND_API_KEY` is a sending key from your Resend account.
- `CONTACT_FROM` is an address on a verified sending domain.

Restart Next after editing. The recipient comes from `person.email`. The visitor’s address is used for replies. The server validates the origin, caps request size, checks fields and limits requests per instance. Set an additional POST rate limit for /api/contact in the Vercel firewall for site-wide enforcement across serverless instances. Without credentials the form reports delivery unavailable and visitors can email directly. Verify delivery to your inbox after configuring the sender. Never commit secrets.

## Recording

Open `/?showcase=true` or press **S**. **Space** toggles playback, **H** hides or restores controls and **Escape** exits. Tap the lower-right corner to restore hidden controls on mobile. Replay starts the 25-second tour again. The recording omits the long archive, toolkit and recognition. The normal intro is session-only. Reduced motion skips the intro, smooth scrolling, WebGL effects and pinning.

## Checks

Run `node tests/contact.mjs` for isolated validation, rate limiting and simulated mail provider tests. No live email is sent.

Run the production server, then `npm test` in a second terminal. The Playwright suite uses Edge on Windows. On other systems run `npx playwright install chromium` first. Set `TEST_URL` to override the default http://localhost:3000. Screenshots go to test-results. The test submits only an invalid message and does not send email.

## Vercel

1. Push the source, lockfile, public assets and configuration to a Git repository. Exclude private originals, .env.local, caches and test results.
2. Import the repository as a Next.js project in Vercel with the default build and output settings. Select Node 22.
3. Add the contact variables and your canonical SITE_URL for production. The preview metadata falls back to VERCEL_PROJECT_PRODUCTION_URL when SITE_URL is unset.
4. Deploy and check the résumé, project links, social preview and one real email from the deployed domain.
