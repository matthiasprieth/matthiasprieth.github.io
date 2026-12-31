import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { ExploreEntry } from "@/data/links";
import { isExternal } from "@/lib/url";

interface LinkItemProps {
  entry: ExploreEntry;
}

export function LinkItem({ entry }: LinkItemProps) {
  const { title, description, icon: Icon, href, links } = entry;
  const hasLinks = Boolean(links && links.length > 0);
  const isPlaceholder = !href && !hasLinks;
  const external = href ? isExternal(href) : false;

  const rowContent = (
    <>
      <span className="link-row__icon" aria-hidden="true">
        <Icon size={19} aria-hidden="true" />
      </span>

      <span className="link-row__body">
        <span className="link-row__title">{title}</span>
        <span className="link-row__description">{description}</span>
      </span>

      {href ? (
        <span className="link-row__trailing" aria-hidden="true">
          {external ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
        </span>
      ) : isPlaceholder ? (
        <span className="link-row__soon">Soon</span>
      ) : null}
    </>
  );

  return (
    <>
      {href ? (
        <a
          className="link-row link-row--interactive"
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {rowContent}
          {external && (
            <span className="sr-only"> (opens in a new tab)</span>
          )}
        </a>
      ) : (
        <div className="link-row">{rowContent}</div>
      )}

      {hasLinks && (
        <ul className="sub-links">
          {links?.map((link) => {
            const linkIsExternal = isExternal(link.href);

            return (
              <li key={`${link.title}-${link.href}`}>
                <a
                  className="sub-link"
                  href={link.href}
                  {...(linkIsExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="sub-link__text">
                    <span className="sub-link__title">{link.title}</span>
                    {link.description && (
                      <span className="sub-link__description">
                        {link.description}
                      </span>
                    )}
                  </span>
                  {linkIsExternal ? (
                    <ArrowUpRight
                      className="sub-link__arrow"
                      size={15}
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="sub-link__arrow sub-link__arrow--right"
                      size={15}
                      aria-hidden="true"
                    />
                  )}
                  {linkIsExternal && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
