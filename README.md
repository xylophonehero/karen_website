# karenworrall.co.uk — link-in-bio site

A Linktree replacement for **Karen Worrall / Cruise Ship Karen**, built with
[Astro](https://astro.build). Fully static, no backend required — fast, free
to host, and everything is edited from a single config file.

## What's on the page

- **Profile header** — avatar, bio, page share button (native share sheet on
  mobile, copy-link on desktop)
- **Social icon row** — Instagram, Facebook, TikTok, YouTube, Patreon, email
- **Link buttons** — Linktree-style, each with its own share/copy button and a
  "featured" highlight style for the main call to action
- **Mailing list signup** for the book (the primary CTA)
- **Chapter preview** — an excerpt that fades out into a "join the list for
  the rest" CTA
- **"Help build this site"** — visitors vote on what gets built next (port
  guides, live webinar, physical book, more chapter previews, Patreon extras)
  and can send open suggestions

## Editing the site

Almost everything lives in **`src/site.config.ts`**: name, bio, avatar,
social links, link buttons, mailing-list copy, the feature-vote options, and
the chapter excerpt. Edit that file, commit, and redeploy.

To replace the placeholder avatar, drop a square photo into `public/` (e.g.
`public/avatar.jpg`) and update `profile.avatar` in the config. Do the same
for `public/og-image.png` (1200×630) so shared links get a nice preview card.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Connecting the mailing list

The signup form POSTs the email to `mailingList.action` in
`src/site.config.ts`. Point it at any provider's form endpoint:

| Provider | What to use |
| --- | --- |
| Buttondown | `https://buttondown.email/api/emails/embed-subscribe/YOUR_USERNAME` |
| MailerLite | The `action` URL from an embedded form |
| Mailchimp | The `action` URL from an embedded form (set `emailFieldName: 'EMAIL'`) |
| n8n / Make / Zapier | A webhook URL that stores the address |

Until an endpoint is configured, the form falls back to opening an email
draft to `mailingList.fallbackEmail`, so no signup is lost in the meantime.

## Collecting votes & suggestions

The "Help build this site" section POSTs JSON to `buildTogether.endpoint`:

```json
{ "type": "vote", "feature": "port-guides", "page": "https://..." }
{ "type": "suggestion", "text": "...", "email": "...", "page": "https://..." }
```

Easy options, no code required:

1. **Formspree** (simplest): create a form at formspree.io and use its URL as
   the endpoint. Votes and suggestions arrive as emails/dashboard entries.
2. **n8n / Make / Zapier webhook**: append rows to a Google Sheet — gives you
   a live tally of which feature is winning.
3. Later: a small serverless function (Netlify/Cloudflare) if you want live
   vote counts displayed on the page.

Votes are also remembered in the visitor's browser (one vote per feature per
device). With no endpoint configured, suggestions fall back to an email
draft to `buildTogether.fallbackEmail`.

## Deploying

Any static host works — Netlify, Vercel, Cloudflare Pages, GitHub Pages.
Typical setup: connect this repo, build command `npm run build`, output
directory `dist/`. Point the `karenworrall.co.uk` DNS at the host per its
instructions.

## Redirecting cruiseshipkaren.com (HostGator)

Once this site is live on karenworrall.co.uk, add a permanent redirect on the
old HostGator site. Either use cPanel → **Domains → Redirects** (choose
Permanent/301, wildcard on), or put this in the `.htaccess` at the root of
cruiseshipkaren.com:

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\.)?cruiseshipkaren\.com$ [NC]
RewriteRule ^(.*)$ https://karenworrall.co.uk/$1 [R=301,L]
```

Keep the old domain registered and redirecting for at least a year so
existing links, QR codes and search results carry over.
