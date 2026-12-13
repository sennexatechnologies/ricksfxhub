# Ricksfxhub

React and TypeScript frontend for the Ricksfxhub education site. Run `pnpm build` to build the site. The host must serve `index.html` as the fallback for client-side routes and serve static files (including `robots.txt`) before applying that fallback.

## Before going live

- **Content:** Edit `src/content.ts` or replace the data source with Payload once connected. Add approved founder information and images, confirmed programme details, articles, community links and authorised testimonials. Only articles marked `published` with a valid publication date appear.
- **Enquiries:** The contact form is a local validation preview. It does not send, store or log entries. Replace the preview handler with a server endpoint backed by validation, rate limiting/spam controls, a privacy notice that matches the real workflow, and a tested delivery or storage path. Show a success message only after the server confirms receipt.
- **WhatsApp:** Set `VITE_WHATSAPP_NUMBER` to the verified international number (digits and optional leading `+`). Set `VITE_WHATSAPP_MESSAGE` if custom default copy is needed. Both values are public, not secrets. Add other channels to `communityChannels` only once verified.
- **Newsletter and analytics:** Neither is connected. Connect approved providers and establish any required consent and disclosures before activating them.
- **Legal:** Review the privacy, terms and risk copy in `src/content.ts` with an appropriate reviewer. Supply the operator details, applicable jurisdictions and privacy contact.
- **Search:** Set `VITE_SITE_URL` to the public HTTPS origin. Preview indexing is intentionally disabled. Once the launch is approved, enable indexing in the Make site settings and rebuild; the build will emit `sitemap.xml` and reference it in `robots.txt`. Route metadata is set by the client; use server rendering or prerendering after the CMS migration if social and search crawlers need full per-page HTML.

Never put private keys or provider credentials in `VITE_*` variables; Vite exposes them in the browser bundle.
