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

All content lives in typed data files; layout components only read from them, so routine edits never require touching a component.

| What | Where |
| --- | --- |
| Page title, description, social preview image | `site` in `src/data/links.ts` |
| Name, wordmark, role, intro copy, avatar | `profile` in `src/data/links.ts` |
| Header icons | `socialLinks` in `src/data/links.ts` |
| Explore rows and recommendations | `exploreLinks` in `src/data/links.ts` |
| Project overview pages + "My projects" links | `projects` in `src/data/projects.ts` |

### Wordmark

The header wordmark comes from `profile.wordmark` (currently `"mprieth"`) and is rendered in Instrument Serif with a terracotta full stop. Change the value to adjust the wordmark text.

### Email icon

`profile.email` is `null` by default, so no email icon is shown. Set it to an address string and the `Mail` icon is added to the header automatically:

```ts
email: "hello@example.com",
```

### Projects

Each entry in the `projects` array in [`src/data/projects.ts`](src/data/projects.ts) does two things automatically:

1. It is listed under **My projects** in the Explore section on the homepage.
2. It gets its own overview page at `/projects/<slug>/` (for example `/projects/mcas-stories/`).

The overview page is driven entirely by the entry:

| Field | Purpose |
| --- | --- |
| `slug` | URL segment: `/projects/<slug>/` |
| `name`, `category`, `tagline` | Title, small label above it, and one-line summary (also used on the homepage) |
| `metaTitle`, `metaDescription` | Page `<title>` and meta / Open Graph description |
| `href`, `hrefLabel` | Live project URL and the domain shown next to the button |
| `image`, `imageAlt`, `imageWidth`, `imageHeight`, `imageCaption` | Screenshot stored in `public/` plus caption and alt text |
| `intro` | Opening paragraphs |
| `highlightsTitle`, `highlights` | "What you can explore" section: list of `{ title, description }` rows |
| `notesTitle`, `notes` | Caveats / context list |
| `facts` | Small "at a glance" grid of `{ label, value }` items |

To add another project, add a screenshot to `public/images/projects/` and append an object to `projects`. No new route or component is needed — `src/app/projects/[slug]/page.tsx` generates a static page for every entry, and `sitemap.ts` picks them up as well.

### Recommendations

"Interesting stuff" stays a placeholder (marked "Soon") until it receives a `links` array in `src/data/links.ts`:

```ts
{
  id: "interesting",
  title: "Interesting stuff",
  description: "Tools, resources and things I recommend.",
  icon: Bookmark,
  links: [
    {
      title: "Resource name",
      href: "https://example.com",
      description: "Why it is worth a look.",
    },
  ],
},
```

- Setting `href` on an explore entry makes the whole row a link.
- `links` entries accept a `title`, an `href` and an optional `description`.
- Internal links (starting with `/`) navigate in place with a right arrow; external `http(s)` links open in a new tab with `rel="noopener noreferrer"`, an up-right arrow and an accessible hint.

### Profile image

`public/images/profile.jpg` holds the profile photo (a square image works best; it is displayed at 84 px on desktop and 64 px on mobile and centre-cropped to a circle). Update `profile.imageAlt` if you change the photo.

- The photo is rendered **in black and white** by default. On hover-capable devices it eases into **colour with a subtle 5% zoom** inside its circular frame (420 ms); touch devices keep the grayscale version. With `prefers-reduced-motion`, the colour returns without the zoom.
- `public/images/profile-fallback.jpg` keeps the original neutral "M." monogram placeholder. To go back to it, copy it over `public/images/profile.jpg`.

### Social preview and icons

- `public/og-image.png` – 1200 × 630 Open Graph / Twitter preview for the homepage
- `src/app/icon.svg` – favicon
- `src/app/apple-icon.png` – 180 × 180 Apple touch icon

The Open Graph and Twitter tags in `src/app/layout.tsx` use `siteUrl` from `src/data/links.ts`, so they always point at the production domain. Project pages use their screenshot as preview image.

## Project structure

```text
.github/workflows/deploy.yml     Build + deploy to GitHub Pages
public/
  CNAME                          matthiasprieth.github.io
  og-image.png                   Homepage social preview (1200 × 630)
  images/profile.jpg             Profile photo
  images/profile-fallback.jpg    Original "M." monogram placeholder
  images/projects/               Screenshots used on project overview pages
src/
  app/
    layout.tsx                   Metadata, local fonts, <html>/<body>
    page.tsx                     Homepage composition
    projects/[slug]/page.tsx     Static project overview pages
    globals.scss                 Design tokens and all styles
    icon.svg                     Favicon
    apple-icon.png               Apple touch icon
    robots.ts                    Generates /robots.txt
    sitemap.ts                   Generates /sitemap.xml (home + projects)
    fonts/                       Locally bundled woff2 fonts + licences
  components/
    Header.tsx                   Wordmark + social icons
    Introduction.tsx             Avatar, name, role and intro copy
    ProfileImage.tsx             Grayscale-to-colour profile photo
    ExploreSection.tsx           "Explore" heading + link list
    LinkItem.tsx                 Link row, placeholder ("Soon") and sub-links
    ProjectArticle.tsx           Editorial layout of a project overview page
    Footer.tsx                   "Made with curiosity." + build-time year
    icons.tsx                    GitHub / LinkedIn brand marks
  data/
    links.ts                     Site, profile, social and explore content
    projects.ts                  Project overview content
  lib/url.ts                     isExternal helper
```

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site on every push to `main` (and on manual dispatch), then deploys `out/` using the official GitHub Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`).

One-time repository setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. This repository is the user site `matthiasprieth.github.io`, so it is served from the root URL; no `basePath` or `assetPrefix` is needed. The custom domain is recorded in `public/CNAME`.

Static export settings in `next.config.ts`:

- `output: "export"` – emits static HTML/CSS/JS into `out/`
- `trailingSlash: true` – folder-style routes (`/index.html`, `/projects/mcas-stories/index.html`) for GitHub Pages
- `images.unoptimized: true` – no image optimisation server; images are served as plain files from `public/`

## Notes

- **Fonts:** Instrument Serif and Inter (latin subsets) are bundled locally in `src/app/fonts/` under the SIL Open Font License; the licence files sit next to them. No requests are made to Google Fonts at build time or at runtime.
- **Icons:** UI icons come from `lucide-react`. Lucide no longer ships brand logos, so the GitHub and LinkedIn marks are small inline SVGs in `src/components/icons.tsx` that share the same sizing API.
- **No authored client JavaScript:** every component is a React Server Component. The footer year is calculated at build time. No third-party scripts are loaded.
- **Accessibility:** semantic landmarks and heading order, a skip link, visible `:focus-visible` outlines, 40 px+ icon targets, text alternatives, contrast-checked colours, and `prefers-reduced-motion` support are built in.
