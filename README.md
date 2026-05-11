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
- `yarn build` - Compile then production build
- `yarn start` - Run production build
- `yarn sitemap` - Generate sitemap and robots.txt
- `yarn clean` - Remove TypeScript and Next build artifacts

## Environment Variables

No required environment variables for local development.

Optional:

- `NEXT_PUBLIC_SITE_URL` - absolute site URL used for canonical/Open Graph/**Twitter** preview image URLs (`og:image`) and sitemap generation. Set this in production so social cards resolve to **https**.
  - Local default: `http://localhost:3000`
  - Example production value: `https://your-domain.com`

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

- This repository is standardized on Yarn (`yarn.lock`).
- If you use npm by mistake, remove `package-lock.json` to avoid lockfile drift.
- App icons are available in `public/` as `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, and `icon.svg`.

## Upgrade notes

- **Next.js 16**, **React 19**, ESLint flat config (`eslint.config.mjs` + `eslint-config-next`).
- **Headless UI** mobile menu updated to **v2** (`Dialog` + `DialogBackdrop` + `DialogPanel`).
- **next/image**: `domains` migrated to **`images.remotePatterns`** in `next.config.js`.
- **Removed**: unused runtime/build packages (unused ESLint plugins, Stylelint toolchain, obsolete types, `autoprefixer` resolution pin, duplicate `@next/eslint-plugin-next`).
- **Added**: `next-sitemap` as a declared devDependency (used by `yarn sitemap`).
- **Dropped**: `stylelint.config.js` (no Stylelint in dependencies).
- **Turbopack**: removed the old **webpack** `rule.include` workaround (Next 12 era); production build uses **Turbopack** by default on Next 16.
- **TypeScript**: `moduleResolution: "bundler"` and `jsx: "react-jsx"` (applied by Next.js to match the framework; keep in sync with `next build` output).
