import Link from "next/link";

import { profile, socialLinks } from "@/data/links";
import { isExternal } from "@/lib/url";

export function Header() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={`${profile.name} – home`}>
        {profile.wordmark}
        <span className="wordmark__dot" aria-hidden="true">
          .
        </span>
      </Link>

      <nav className="social-nav" aria-label="Social links">
        <ul className="social-nav__list">
          {socialLinks.map(({ label, href, icon: Icon }) => {
            const external = isExternal(href);

            return (
              <li key={label}>
                <a
                  className="social-nav__link"
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={
                    external ? `${label} (opens in a new tab)` : label
                  }
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
