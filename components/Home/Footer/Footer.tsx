import React from "react";

import SocialLinks from "@/components/shared/social-links";

const Footer = () => {
  return (
    <footer
      className="py-8 text-center text-[var(--color-text-secondary)] bg-[var(--color-canvas)] border-t border-[#3E7BFA]/10 relative z-10"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-6">
        <SocialLinks className="justify-center" />
        <p className="text-base font-medium">
          &copy; {new Date().getFullYear()} <span className="text-[var(--color-text-primary)]">Sandesh Dhakal</span>. Built with Next.js, React & Tailwind CSS.
        </p>
        {/* FlyRank Graduate Badge: to be added after track completion */}
      </div>
    </footer>
  );
};

export default Footer;
