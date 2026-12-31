import { Bookmark, FolderCode, Mail } from "lucide-react";

import {
  GitHubIcon,
  LinkedInIcon,
  type IconComponent,
} from "@/components/icons";

import { projects } from "./projects";

/* -------------------------------------------------------------------------- */
/*  Site metadata                                                             */
/* -------------------------------------------------------------------------- */

/** Canonical origin of the site (used for metadata, robots.txt, sitemap.xml). */
export const siteUrl = "https://matthiasprieth.github.io";

export const site = {
  name: "Matthias Prieth",
  title: "Matthias Prieth – Frontend Engineer",
  description:
    "Personal homepage of Matthias Prieth, Frontend Engineer working with TypeScript and React.",
  ogImage: "/og-image.png",
  ogImageAlt: "Matthias Prieth – Frontend Engineer",
} as const;

/* -------------------------------------------------------------------------- */
/*  Profile                                                                   */
/* -------------------------------------------------------------------------- */

export interface Profile {
  /** Short wordmark shown in the header (without the accent dot). */
  wordmark: string;
  name: string;
  /** Professional description shown under the name. */
  role: string;
  /** First line of the introduction. */
  tagline: string;
  /** Short personal sentence below the tagline. */
  note: string;
  /** Path to the profile image inside `public/`. */
  image: string;
  imageAlt: string;
  /**
   * Optional email address. Set it to a string (e.g. "hello@example.com")
   * to show an email icon in the header; `null` hides it.
   */
  email: string | null;
}

export const profile: Profile = {
  wordmark: "mprieth",
  name: "Matthias Prieth",
  role: "Frontend Engineer · TypeScript · React",
  tagline: "Building things for the web.",
  note: "I enjoy exploring technology, building useful things and experimenting with new ideas.",
  image: "/images/profile.jpg",
  imageAlt: "Portrait of Matthias Prieth",
  email: null,
};

/* -------------------------------------------------------------------------- */
/*  Social links (header)                                                     */
/* -------------------------------------------------------------------------- */

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
}

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/matthiasprieth",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://at.linkedin.com/in/matthiasprieth",
    icon: LinkedInIcon,
  },
  // Shown automatically once `profile.email` is set.
  ...(profile.email
    ? [{ label: "Email", href: `mailto:${profile.email}`, icon: Mail }]
    : []),
];

/* -------------------------------------------------------------------------- */
/*  Explore section                                                           */
/* -------------------------------------------------------------------------- */

/** A link listed beneath an explore entry (e.g. an individual project). */
export interface SubLink {
  title: string;
  href: string;
  description?: string;
}

export interface ExploreEntry {
  /** Stable key used for rendering lists. */
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
  /** When set, the whole row becomes a link. */
  href?: string;
  /**
   * Optional links rendered beneath the row. Entries without `href` or
   * `links` are treated as placeholders and marked as "Soon".
   */
  links?: SubLink[];
}

export const exploreLinks: ExploreEntry[] = [
  {
    id: "github",
    title: "GitHub",
    description: "My open-source projects and repositories.",
    href: "https://github.com/matthiasprieth",
    icon: GitHubIcon,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "Professional experience and background.",
    href: "https://at.linkedin.com/in/matthiasprieth",
    icon: LinkedInIcon,
  },
  {
    id: "projects",
    title: "My projects",
    description: "Things I've built and experimented with.",
    icon: FolderCode,
    // Generated from `src/data/projects.ts`: each project links to its
    // overview page at /projects/<slug>/.
    links: projects.map((project) => ({
      title: project.name,
      href: `/projects/${project.slug}/`,
      description: project.tagline,
    })),
  },
  {
    id: "interesting",
    title: "Interesting stuff",
    description: "Tools, resources and things I recommend.",
    icon: Bookmark,
    // Add recommended links here; they appear beneath this row:
    // links: [
    //   {
    //     title: "Resource name",
    //     href: "https://example.com",
    //     description: "Why it is worth a look.",
    //   },
    // ],
  },
];
