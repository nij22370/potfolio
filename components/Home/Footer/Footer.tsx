import React from "react";

import SocialLinks from "@/components/shared/social-links";
import { EYEBROW_TEXT } from "@/lib/styles/typography";

import FooterNav from "./FooterNav";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-accent/10 bg-[var(--color-canvas)] py-8 text-[var(--color-text-secondary)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-start md:justify-between">
        {/* Left: social profiles */}
        <div className="flex flex-wrap items-center gap-4">
          <span className={EYEBROW_TEXT}>Connect</span>
          <SocialLinks />
        </div>

        {/* Right: section links and copyright */}
        <div className="flex flex-col gap-4 md:items-end">
          <FooterNav />
          <p className="text-sm md:text-right">
            &copy; {new Date().getFullYear()} <span className="text-[var(--color-text-primary)]">Sandesh Dhakal</span>.
            Built with Next.js, React & Tailwind CSS.
          </p>
        </div>
      </div>
      {/* FlyRank Graduate Badge: to be added after track completion */}
    </footer>
  );
};

export default Footer;
