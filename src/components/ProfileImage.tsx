import Image from "next/image";

import { profile } from "@/data/links";

export function ProfileImage() {
  return (
    <span className="profile-image-frame">
      <Image
        className="profile-image"
        src={profile.image}
        alt={profile.imageAlt}
        width={168}
        height={168}
        preload
      />
    </span>
  );
}
