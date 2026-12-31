import { exploreLinks } from "@/data/links";

import { LinkItem } from "./LinkItem";

export function ExploreSection() {
  return (
    <section className="explore" aria-labelledby="explore-heading">
      <h2 id="explore-heading" className="explore__heading">
        Explore
      </h2>

      <ul className="link-list">
        {exploreLinks.map((entry) => (
          <li key={entry.id} className="link-list__item">
            <LinkItem entry={entry} />
          </li>
        ))}
      </ul>
    </section>
  );
}
