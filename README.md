# piyushsonar.in

Personal portfolio website for [Piyush A. Sonar](https://piyushsonar.in), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 7**, and **Tailwind CSS 4**, statically exported and deployed to **Cloudflare Pages**.

[![CI](https://github.com/ipiyushsonar/piyushsonar.in/actions/workflows/ci.yml/badge.svg)](https://github.com/ipiyushsonar/piyushsonar.in/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/ipiyushsonar/piyushsonar.in)](https://github.com/ipiyushsonar/piyushsonar.in/blob/main/LICENSE.md)
[![GitHub last commit](https://img.shields.io/github/last-commit/ipiyushsonar/piyushsonar.in)](https://github.com/ipiyushsonar/piyushsonar.in/commits/main)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/9721/badge)](https://www.bestpractices.dev/projects/9721)

## Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, `output: "export"`)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Heroicons](https://heroicons.com/)
- **Language:** [TypeScript 7](https://www.typescriptlang.org/)
- **Linting & Formatting:** [ESLint 10](https://eslint.org/) (JS/config), [Oxlint](https://oxc.rs/) (TS/React/Next/a11y), [Prettier](https://prettier.io/)
- **Package Manager:** [pnpm](https://pnpm.io/) (build script policies in `pnpm-workspace.yaml`)
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)

## Project Structure

```text
app/
  globals.css          # Tailwind v4 theme tokens & base styles
  icon.png             # App Router favicon
  layout.tsx           # Root layout, fonts, Metadata API & JSON-LD schema
  manifest.ts          # Static web app manifest
  not-found.tsx        # Branded 404 page
  page.tsx             # Home page (Server Component)
  robots.ts            # Static robots.txt
  sitemap.ts           # Static sitemap.xml
components/
  container.tsx        # Centered max-width layout container
  home/                # Hero, About, Projects, Footer sections
  lib/                 # Reusable UI primitives (Header, Paragraph, Link, LinkButton)
data/
  portfolio.ts         # Centralized profile, projects, and social links
lib/
  cn.ts                # Zero-dependency class name helper
public/
  _headers             # Cloudflare Pages security & caching headers
  favicon.png          # Icon referenced by manifest.webmanifest
  og.png               # Open Graph preview image (1200x630)
  projects/            # Optimized WebP project screenshots
  .well-known/         # Domain verification files
```

## Customization

Edit [`data/portfolio.ts`](data/portfolio.ts) to update bio, role, location, projects, tags, screenshots, or social links.

## Local Development

Prerequisites: Node.js `>=22` (see [`.node-version`](.node-version)) and `pnpm` (see `packageManager` in [`package.json`](package.json)).

```sh
pnpm install
pnpm dev
```

Open [http://localhost:3000/](http://localhost:3000/) to preview.

## Scripts

| Command                | Description                                         |
| :--------------------- | :-------------------------------------------------- |
| `pnpm dev`             | Start the local Next.js dev server                  |
| `pnpm build`           | Build the static export into `out/`                 |
| `pnpm preview`         | Serve the static `out/` directory locally           |
| `pnpm typecheck`       | Run TypeScript type checking (`tsc --noEmit`)       |
| `pnpm lint`            | Run ESLint (JS/MJS) and Oxlint (TS/React/Next/a11y) |
| `pnpm prettier:check`  | Check formatting across the repo                    |
| `pnpm prettier:format` | Format files with Prettier                          |
| `pnpm clean:build`     | Remove `.next/` and `out/`                          |

## Deployment

Pushes to `main` are deployed via **Cloudflare Pages** using the static export directory `out/` (configured in [`wrangler.toml`](wrangler.toml)), Node version from [`.node-version`](.node-version), and HTTP security/cache headers from [`public/_headers`](public/_headers).

## Maintenance

- **CI:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs `prettier:check`, `lint`, `typecheck`, and `build` with SHA-pinned GitHub Actions.
- **Dependencies:** Weekly grouped updates for npm and GitHub Actions via [`.github/dependabot.yml`](.github/dependabot.yml), plus PR vulnerability checks in [`.github/workflows/dependency-review.yml`](.github/workflows/dependency-review.yml) (`fail-on-severity: moderate`).
- **Security:** See [`SECURITY.md`](SECURITY.md).
- **License:** [MIT](LICENSE.md).
