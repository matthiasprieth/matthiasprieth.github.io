import { profile } from "@/data/links";

import { ProfileImage } from "./ProfileImage";

export function Introduction() {
  return (
    <section className="intro" aria-labelledby="intro-name">
      <div className="intro__identity">
        <ProfileImage />
        <div className="intro__heading">
          <h1 id="intro-name" className="intro__name">
            {profile.name}
          </h1>
          <p className="intro__role">{profile.role}</p>
        </div>
      </div>

      <div className="intro__copy">
        <p className="intro__lead">{profile.tagline}</p>
        <p className="intro__note">{profile.note}</p>
      </div>
    </section>
  );
}
