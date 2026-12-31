# matthiasprieth.github.io

Personal homepage and link hub of **Matthias Prieth** – Frontend Engineer working with TypeScript and React.

- **Live site:** https://matthiasprieth.github.io
- **Stack:** Next.js (App Router), TypeScript, SCSS, Lucide icons
- **Hosting:** static export (`out/`) deployed to GitHub Pages via GitHub Actions

## Quick start

Requires Node.js 20.9 or newer (CI uses Node 24) and npm.

```bash
npm install
npm run dev        # local development on http://localhost:3000
npm run build      # static export into out/
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
```

`npm run build` produces a self-contained static site in `out/`. There is no server, database, API or external CMS.

## Editing content

Everything editable lives in [`src/data/links.ts`](src/data/links.ts). The layout components only read from that file, so routine content changes never require touching a component.

| What | Export in `src/data/links.ts` |
| --- | --- |
| Page title, description, social preview image | `site` |
| Name, wordmark, role, intro copy, avatar | `profile` |
| Header icons | `socialLinks` |
| Explore rows, projects, recommendations | `exploreLinks` |

### Email icon

`profile.email` is `null` by default, so no email icon is shown. Set it to an address string and the `Mail` icon is added to the header automatically:

```ts
email: "hello@example.com",
```

### Adding projects or recommendations

"My projects" and "Interesting stuff" are placeholders (marked "Soon") until they receive links. Add a `links` array to either entry and the row turns into a group with the links listed underneath:

```ts
{
  id: "projects",
  title: "My projects",
  description: "Things I've built and experimented with.",
  icon: FolderCode,
  links: [
    {
      title: "Project name",
      href: "https://github.com/matthiasprieth/project-name",
      description: "One short line about what it is.",
    },
  ],
},
```

- Setting `href` on an entry makes the whole row a link.
- `links` entries accept a `title`, an `href` and an optional `description`.
- External `http(s)` links open in a new tab with `rel="noopener noreferrer"` and an accessible hint.
- Entries can be reordered, removed or added freely; `id` is used as the React key.

### Profile image

Replace `public/images/profile.jpg` with your own square photo (640 × 640 px is plenty; it is displayed at 84 px on desktop and 64 px on mobile and centre-cropped to a circle). The repository currently contains a neutral **"M." monogram placeholder**, not a portrait. Update `profile.imageAlt` if you want different alt text.

### Social preview and icons

- `public/og-image.png` – 1200 × 630 Open Graph / Twitter preview
- `src/app/icon.svg` – favicon
- `src/app/apple-icon.png` – 180 × 180 Apple touch icon

The Open Graph and Twitter tags in `src/app/layout.tsx` use `siteUrl` from `src/data/links.ts`, so they always point at the production domain.

## Project structure

```text
.github/workflows/deploy.yml   Build + deploy to GitHub Pages
public/
  CNAME                        matthiasprieth.github.io
  og-image.png                 Social preview image (1200 × 630)
  images/profile.jpg           Profile image (replaceable placeholder)
src/
  app/
    layout.tsx                 Metadata, local fonts, <html>/<body>
    page.tsx                   Homepage composition
    globals.scss               Design tokens and all styles
    icon.svg                   Favicon
    apple-icon.png             Apple touch icon
    robots.ts                  Generates /robots.txt
    sitemap.ts                 Generates /sitemap.xml
    fonts/                     Locally bundled woff2 fonts + licences
  components/
    Header.tsx                 Wordmark + social icons
    Introduction.tsx           Avatar, name, role and intro copy
    ProfileImage.tsx           Static profile image
    ExploreSection.tsx         "Explore" heading + link list
    LinkItem.tsx               Link row, placeholder ("Soon") and sub-links
    Footer.tsx                 "Made with curiosity." + build-time year
    icons.tsx                  GitHub / LinkedIn brand marks
  data/links.ts                All editable content
  lib/url.ts                   isExternal helper
```

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site on every push to `main` (and on manual dispatch), then deploys `out/` using the official GitHub Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`).

One-time repository setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. This repository is the user site `matthiasprieth.github.io`, so it is served from the root URL; no `basePath` or `assetPrefix` is needed. The custom domain is recorded in `public/CNAME`.

Static export settings in `next.config.ts`:

- `output: "export"` – emits static HTML/CSS/JS into `out/`
- `trailingSlash: true` – folder-style routes (`/index.html`) for GitHub Pages
- `images.unoptimized: true` – no image optimisation server; images are served as plain files from `public/`

## Notes

- **Fonts:** Instrument Serif and Inter (latin subsets) are bundled locally in `src/app/fonts/` under the SIL Open Font License; the licence files sit next to them. No requests are made to Google Fonts at build time or at runtime.
- **Icons:** UI icons come from `lucide-react`. Lucide no longer ships brand logos, so the GitHub and LinkedIn marks are small inline SVGs in `src/components/icons.tsx` that share the same sizing API.
- **No authored client JavaScript:** every component is a React Server Component. The footer year is calculated at build time. No third-party scripts are loaded.
- **Accessibility:** semantic landmarks and heading order, a skip link, visible `:focus-visible` outlines, 40 px+ icon targets, text alternatives, contrast-checked colours, and `prefers-reduced-motion` support are built in.
