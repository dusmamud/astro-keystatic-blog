# Astro + Keystatic Demo Blog

A simple demo blog that shows how **Astro + Keystatic** work together. No database, no separate CMS server: posts live as files in this repo, and the Keystatic admin UI edits them through GitHub.

- **Site:** Astro (static pages) + Keystatic admin at `/keystatic`
- **Storage:** Keystatic **Cloud** mode — editors sign in with Keystatic Cloud, no GitHub account and no custom GitHub App needed
- **Hosting:** Cloudflare Pages, deployed by the GitHub Actions workflow in `.github/workflows/deploy.yml`

## Run locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:4321 — the blog is on the homepage, the admin at http://localhost:4321/keystatic.

> **Local dev note:** the config uses Cloud storage (`keystatic.config.ts`), so the admin UI needs the real Cloud project slug to sign in (step 1 below). The blog pages themselves build and work from the files in `src/content/posts` regardless. To try the admin UI without Cloud, temporarily change `kind: 'cloud'` to `kind: 'local'` in `keystatic.config.ts` and remove the `cloud` block — local mode edits files on your own machine only.

## How it works

1. A post is a `.mdoc` file in `src/content/posts` (title, description, publish date, optional cover image, body text).
2. The Keystatic admin (`/keystatic`) shows a form for each post. Saving writes the file and commits it to GitHub.
3. The push triggers the GitHub Actions workflow, which builds the site and deploys it to Cloudflare Pages. The change is live in about 1–2 minutes.

## To go live — 2 remaining steps

### 1. Connect Keystatic Cloud (admin sign-in)

1. Go to https://keystatic.com/cloud and create an account.
2. Create a team and a project, and connect it to this repo (`dusmamud/astro-keystatic-blog`).
3. On the project's settings page you will find a ready-to-paste snippet. Copy the project slug (it looks like `my-team/astro-keystatic-blog`).
4. In `keystatic.config.ts`, replace `'YOUR_KEYSTATIC_CLOUD_PROJECT'` with your real slug.
5. Commit and push. The admin at `/keystatic` will then let editors sign in.

### 2. Set up Cloudflare Pages deploy

Either of these works — pick one:

**Option A — GitHub Actions (already wired up):**
1. In this repo go to **Settings → Secrets and variables → Actions** and add two secrets:
   - `CLOUDFLARE_API_TOKEN` — a Cloudflare API token with **Pages: Edit** and **Account Settings: Read** (create it at https://dash.cloudflare.com/profile/api-tokens)
   - `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID (right sidebar of the Cloudflare dashboard)
2. Push to `main`. The workflow creates the Pages project `astro-keystatic-blog` on the first successful run and deploys `dist/`.

**Option B — Cloudflare dashboard:**
1. In Cloudflare, **Workers & Pages → Create → Pages → Connect to Git**, pick this repo.
2. Build command `pnpm install && pnpm build`, output directory `dist`, Node version 22.
3. Every push to `main` then deploys automatically (the Actions workflow is not needed in this case).

## Project structure

```
astro.config.mjs            Astro + React + Markdoc + Keystatic + Cloudflare adapter
keystatic.config.ts         Keystatic collections (posts) + Cloud storage
src/content.config.ts       Astro content collection for the posts
src/content/posts/*.mdoc    The blog posts (created/edited via Keystatic)
src/pages/index.astro       Homepage — lists all posts
src/pages/posts/[slug].astro  Single post page
src/layouts/Layout.astro    Shared layout + light-theme styles
.github/workflows/deploy.yml  Build + deploy to Cloudflare Pages
```

## Notes

- **Free plan limits:** Keystatic Cloud free allows up to 3 users per team, unlimited teams/projects. Cloud Images and multi-player editing are Pro features — images here are stored in the repo (`public/images/posts`).
- **No scheduling / approval workflow:** Keystatic has no native scheduled publishing or review flow; a save publishes on the next rebuild.
- **One team per customer** if this pattern is reused for client sites: everyone in a team can see all of that team's projects.
