/**
 * Project overviews.
 *
 * Every entry in `projects` automatically:
 *  - gets a page at `/projects/<slug>/`
 *  - appears under "My projects" in the Explore section on the homepage
 *
 * Add a new object to the array to publish another project overview.
 */

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface Project {
  /** URL segment: the overview page lives at `/projects/<slug>/`. */
  slug: string;
  name: string;
  /** Short label above the title on the overview page. */
  category: string;
  /** One-line summary used on the homepage, on the overview page and in metadata. */
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  /** External link to the live project. */
  href: string;
  /** Domain shown next to the primary link button. */
  hrefLabel: string;
  /** Screenshot (inside `public/`) shown on the overview page. */
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageCaption: string;
  /** Opening paragraphs on the overview page. */
  intro: string[];
  highlightsTitle: string;
  highlights: ProjectHighlight[];
  notesTitle: string;
  notes: string[];
  facts: ProjectFact[];
}

export const projects: Project[] = [
  {
    slug: "mcas-stories",
    name: "MCAS Stories",
    category: "Project",
    tagline: "What people with MCAS tried – and what happened next.",
    metaTitle: "MCAS Stories – A project by Matthias Prieth",
    metaDescription:
      "MCAS Stories gathers people's own reports of MCAS symptoms, triggers and treatments – story by story, counted together. A project by Matthias Prieth.",
    href: "https://mcas-stories.vercel.app/",
    hrefLabel: "mcas-stories.vercel.app",
    image: "/images/projects/mcas-stories.png",
    imageAlt:
      "Homepage of MCAS Stories with the headline 'What people with MCAS tried — and what happened next' and summary statistics.",
    imageWidth: 1280,
    imageHeight: 610,
    imageCaption:
      "The MCAS Stories homepage: people's reports gathered story by story and counted together.",
    intro: [
      "MCAS Stories is a browsable, multilingual index of people's own accounts of living with MCAS (mast cell activation syndrome). It gathers what people report about their symptoms, triggers and treatments – story by story – and counts those accounts together.",
      "The aim is simple: make it easier to see what helped people like you, what didn't, and what made things worse. Stories come from public r/MCAS posts, retold under pseudonyms with links to their sources; nothing on the site is medical advice.",
    ],
    highlightsTitle: "What you can explore",
    highlights: [
      {
        title: "Stories",
        description:
          "Search and filter thousands of first-person accounts by outcome and condition label, each one linked to its source posts.",
      },
      {
        title: "Treatments",
        description:
          "Dozens of treatments grouped into eight broad approaches – from H1 antihistamines and mast-cell stabilizers to diet, supplements and avoidance – with counts of what helped, what didn't and what faded.",
      },
      {
        title: "Find what helps",
        description:
          "Pick the symptoms you recognise. MCAS Stories looks for people who described all of them, then shows how they are doing and what they credit.",
      },
      {
        title: "Compare and trends",
        description:
          "Put up to four treatments side by side, or look at what people tried by era, condition group and how ill they were.",
      },
      {
        title: "Matrix, paths and voices",
        description:
          "A symptom-by-treatment matrix, timelines of how functional level changed over time, and verbatim quotes that link back to the story they came from.",
      },
      {
        title: "Data lab",
        description:
          "An open audit of who is in the index: diagnosis status, recorded outcomes, onset years and what the dataset contains.",
      },
    ],
    notesTitle: "Read it with care",
    notes: [
      "These are people's own reports, not trial results. There is no control group, and MCAS symptoms fluctuate on their own.",
      "People who feel better may stop posting, so recovery can be under-counted; an outcome is only as current as someone's latest update.",
      "Every reading is tied to the person's own words – if there is no quote behind a label, it is left out.",
      "MCAS Stories is not medical advice. Talk to a clinician who understands mast cell disorders before starting or stopping any treatment.",
    ],
    facts: [
      { label: "Status", value: "Live" },
      { label: "Languages", value: "English · Deutsch · Español · Français · Italiano" },
      { label: "Built with", value: "Next.js" },
      { label: "Source", value: "Public r/MCAS reports, under pseudonyms" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
