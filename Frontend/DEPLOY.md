# Vortexcubes

Use a single Node 22.23+ server and persistent writable storage. SQLite stores submissions, newsletter consent timestamps and article edits in DATA_DIR/site.sqlite. Keep the whole data directory private. Use SQLite's backup command or stop the service before backing up the volume. Avoid ephemeral filesystems and multiple replicas.

## Local preview

1. Run `npm ci` and `npm run build`. Run `npm test` with Playwright Chromium installed. The test uses a separate database, disables external email and listens on loopback port 3674.
2. Copy .env.example to .env.local if it does not exist. For ADMIN_TOKEN use an independent random key generated with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Never commit this file.
3. Run `npm start`. Open http://127.0.0.1:3000/admin and enter the key from .env.local. A missing key or one shorter than 32 characters disables access. The browser keeps it in component memory until sign-out or refresh.
4. Use Leads to track follow-up and notification results. A submission is accepted once saved. Failed and Unconfigured notifications require manual follow-up. Subscribers lists opt-ins. Posts edits existing articles and creates new ones. Clear Publish to hide an article. Published changes appear on fresh page loads.
5. When upgrading a local installation, place the former newsletter.json in DATA_DIR for a one-time import. For Docker, provision the file in the named volume before starting.

## Production

- Set the canonical HTTPS address in NEXT_PUBLIC_SITE_URL. Configure a verified sender and destination with CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL. Set RESEND_API_KEY or SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT and SMTP_SECURE. Send a test inquiry and verify both the inbox and the dashboard.
- Supply NEXT_PUBLIC_GA_ID for opt-in analytics and GOOGLE_SITE_VERIFICATION for the Search Console HTML tag. Rebuild after changing these. Verify ownership and submit /sitemap.xml in Search Console. Use the URL prefix https://www.vortexcubes.com/ and only the HTML tag's content value for verification. Check page views after allowing analytics on /privacy-policy. Verify generate_lead (project or consultation), newsletter_signup and contact_click (whatsapp, phone or email) in GA4. The custom parameter is contact_method. Check that the production form backend is working before using these events to measure results.
- Calendar links hold a requested time. Staff must confirm availability, then send the invitation.
- FAQ search runs in the browser. Optional AI needs NEXT_PUBLIC_AI_ENABLED=true at build time, a trusted HTTPS chat completions URL in CHAT_ENDPOINT, CHAT_MODEL and optional CHAT_API_KEY on the server. Review provider privacy settings and set a spending cap. The browser sends only the opted-in question. The server adds public FAQs. AI failures fall back to FAQ search.
- Use a separate production .env.local and a fresh admin key. Run `docker compose --env-file .env.local up -d --build`. Mount the named volume across upgrades. Keep an HTTPS reverse proxy in front of 127.0.0.1:3000, overwrite forwarding headers, limit request sizes, rate-limit API routes and restrict admin access. Point approved DNS records at the server after staging checks. Recheck mail, consent, booking and database recovery before launch.
- The source archive omits credentials, local databases, the reference gallery and build outputs. The old Prisma schema is unused.

## Content review

The supplied company profile confirms 93+ international and 133+ domestic projects on page 5 and shows portfolio visuals on pages 8–11. The SEO and Meta report supports Hemish Lifestyle reach, clicks and spend and the Reels views and audience totals. Confirm the other campaign claims, detailed case narratives and permission for publication with the business. The testimonial list remains empty until attributed quotes are approved.

## Operations

- The public form and assistant limits run per server instance. Vercel uses the forwarded client address. On a single Node host only set TRUST_PROXY=true if the front proxy replaces X-Forwarded-For. Otherwise clients share a local bucket. For a global quota across instances use an edge rule.
- On first SQLite use the server takes a snapshot, then checks hourly for a new UTC day. Keep the last 14 successful daily snapshots in DATA_DIR/backups or set SQLITE_BACKUP_DIR to a separate private persistent volume. Do not expose or commit backups. To recover, stop the site, preserve the existing data directory intact, copy a verified snapshot as site.sqlite into a fresh private directory and point DATA_DIR there. Restart and verify records before reopening traffic.
- For production on GitHub, put both workflow files at repository root under .github/workflows on the default branch, outside Frontend. Enable Actions and failed-run notifications. The health job checks the home, contact, work and sitemap endpoints every 15 minutes and crawls internal HTML page links daily. Schedule timing is approximate. The crawler excludes external sites, downloads, API paths, fragments and admin pages. Test manually with node scripts/monitor.mjs --links.
- Connect a private primary Vercel Blob store to the Vercel project using BLOB_READ_WRITE_TOKEN. Add that token and BACKUP_BLOB_READ_WRITE_TOKEN for a second private store as GitHub Actions secrets. Never expose backup credentials in the browser. The daily job at 01:43 UTC fails if unconfigured or empty. Run manually after setup and inspect the result. It verifies the compressed archive before pruning snapshots older than the latest 14 copies. The export reads records sequentially so changes during the run may appear in the next snapshot.
- For Blob recovery, download the selected private .json.gz archive with authorized access. Decompress locally in a private location. Restore each records entry as JSON at its pathname with private access to an empty replacement store. Verify counts and dashboard contents before switching the production and backup job source token.
- Run node --experimental-strip-types scripts/check-operations.mjs with Node 22.23+ after installing dependencies and creating .next via dev or build.
