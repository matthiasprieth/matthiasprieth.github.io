import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import type { Project } from "@/data/projects";
import { isExternal } from "@/lib/url";

interface ProjectArticleProps {
  project: Project;
}

interface ProjectLinkProps {
  className?: string;
  href: string;
  children: ReactNode;
}

function ProjectLink({ className, href, children }: ProjectLinkProps) {
  const external = isExternal(href);

  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function ProjectArticle({ project }: ProjectArticleProps) {
  return (
    <article className="project" aria-labelledby="project-title">
      <nav className="project__breadcrumb" aria-label="Breadcrumb">
        <Link className="project__back" href="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>
      </nav>

      <header className="project__header">
        <p className="project__eyebrow">{project.category}</p>
        <h1 id="project-title" className="project__title">
          {project.name}
        </h1>
        <p className="project__tagline">{project.tagline}</p>

        <div className="project__intro">
          {project.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="project__actions">
          <ProjectLink className="button-link" href={project.href}>
            Visit the live project
            <ArrowUpRight size={17} aria-hidden="true" />
          </ProjectLink>
          <span className="project__href">{project.hrefLabel}</span>
        </div>
      </header>

      <figure className="project__figure">
        <Image
          className="project__image"
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          sizes="(max-width: 720px) 100vw, 672px"
          loading="eager"
        />
        <figcaption className="project__caption">
          {project.imageCaption}
        </figcaption>
      </figure>

      <dl className="project__facts">
        {project.facts.map((fact) => (
          <div className="project__fact" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="project__section" aria-labelledby="project-explore">
        <h2 id="project-explore" className="project__section-title">
          {project.highlightsTitle}
        </h2>
        <ol className="project__highlights">
          {project.highlights.map((highlight, index) => (
            <li className="project__highlight" key={highlight.title}>
              <span className="project__highlight-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="project__highlight-body">
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="project__section" aria-labelledby="project-notes">
        <h2 id="project-notes" className="project__section-title">
          {project.notesTitle}
        </h2>
        <ul className="project__notes">
          {project.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <aside className="project__outro" aria-label={`Visit ${project.name}`}>
        <div className="project__outro-copy">
          <p className="project__outro-title">
            See what people tried – and what happened next.
          </p>
          <p className="project__outro-text">
            Browse the stories, treatments and data at {project.hrefLabel}.
          </p>
        </div>
        <ProjectLink className="button-link" href={project.href}>
          Visit {project.name}
          <ArrowUpRight size={17} aria-hidden="true" />
        </ProjectLink>
      </aside>
    </article>
  );
}
