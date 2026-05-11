# Portfolio

Personal portfolio site built with Next.js, React, TypeScript, and Tailwind CSS.

## Prerequisites

- Node.js 18 LTS (recommended)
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

- `NEXT_PUBLIC_SITE_URL` - absolute site URL used for canonical/Open Graph tags and sitemap generation.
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
