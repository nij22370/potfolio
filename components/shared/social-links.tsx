import type { IconType } from "react-icons";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { SOCIAL_LINKS, type SocialId } from "@/constant/social-links";
import { ICON_BUTTON } from "@/lib/styles/surfaces";

const ICONS: Record<SocialId, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  facebook: FaFacebookF,
};

export type SocialLinksProps = {
  className?: string;
};

/** Round icon links to every social profile in `SOCIAL_LINKS`. */
export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIAL_LINKS.map((link) => {
        const Icon = ICONS[link.id];
        return (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={ICON_BUTTON}
          >
            <Icon className="text-xl text-[var(--text-heading)]" />
          </a>
        );
      })}
    </div>
  );
}
