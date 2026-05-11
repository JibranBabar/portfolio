# Portfolio

Personal portfolio site built with Next.js, React, TypeScript, and Tailwind CSS.

## Prerequisites

- Node.js **20.9+** (required by Next.js 16.x)
- Yarn classic (`yarn`)

## Quick Start

```bash
yarn install
yarn dev
```

App runs at `http://localhost:3000`.

## Available Scripts

- `yarn dev` - TypeScript project build then Next.js dev server
- `yarn compile` - TypeScript build (`tsc --build`)
- `yarn lint` - Prettier write + ESLint fix for `src`
- `yarn build` - Compile, production build, then `next-sitemap`
- `yarn start` - Run production build
- `yarn sitemap` - Generate sitemap and robots.txt (also runs at end of `yarn build`)
- `yarn og:image` - Regenerate `public/og.png` (1200×630) from `scripts/og-template.svg`
- `yarn clean` - Remove TypeScript and Next build artifacts

## Environment Variables

Copy [.env.example](./.env.example) to `.env.local` and adjust values locally (do not commit secrets).

No required environment variables for local development.

Optional:

- `NEXT_PUBLIC_SITE_URL` - absolute site URL used for canonical/Open Graph/**Twitter** preview image URLs (`og:image`) and sitemap generation. Set this in production so social cards resolve to **https**.
  - Local default: `http://localhost:3000`
  - Example production value: `https://your-domain.com`

**Contact form (`/api/contact`)** — configure **one** backend (otherwise the UI falls back to `mailto:`):

- **Formspree (quickest):** create a form at [formspree.io](https://formspree.io), then set `CONTACT_FORMSPREE_FORM_ID` to the ID from `https://formspree.io/f/<id>` (server-only; not `NEXT_PUBLIC`).
- **Resend (email API):** set `RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL` (your inbox), and optionally `CONTACT_EMAIL_FROM` (must be a verified sender/domain in Resend; default is Resend’s onboarding sender for testing).

## Full Validation Flow

```bash
yarn install
yarn clean
yarn compile
yarn lint
yarn build
yarn start
```

## Notes

- Dependency updates: [Dependabot](https://docs.github.com/en/code-security/dependabot) is configured weekly in `.github/dependabot.yml` (enable Dependabot in repo settings if needed).
- This repository is standardized on Yarn (`yarn.lock`).
- If you use npm by mistake, remove `package-lock.json` to avoid lockfile drift.
- App icons are available in `public/` as `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, and `icon.svg`.

## Upgrade notes

- **Next.js 16**, **React 19**, ESLint flat config (`eslint.config.mjs` + `eslint-config-next`).
- **Headless UI** mobile menu updated to **v2** (`Dialog` + `DialogBackdrop` + `DialogPanel`).
- **next/image**: `domains` migrated to **`images.remotePatterns`** in `next.config.js`.
- **Removed**: unused runtime/build packages (unused ESLint plugins, Stylelint toolchain, obsolete types, `autoprefixer` resolution pin, duplicate `@next/eslint-plugin-next`).
- **Added**: `next-sitemap` as a declared devDependency; config file is **`next-sitemap.config.js`** (required by `next-sitemap` v4+).
- **Dropped**: `stylelint.config.js` (no Stylelint in dependencies).
- **Turbopack**: removed the old **webpack** `rule.include` workaround (Next 12 era); production build uses **Turbopack** by default on Next 16.
- **TypeScript**: `moduleResolution: "bundler"` and `jsx: "react-jsx"` (applied by Next.js to match the framework; keep in sync with `next build` output).
