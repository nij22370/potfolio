"use client";
import React from "react";

import { NavLinks } from "@/constant/constant";
import { scrollToSection } from "@/lib/scroll";

/** Section links, same list and smooth scroll as the navbar. */
export default function FooterNav() {
  return (
    <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
      {NavLinks.map((link) => (
        <a
          key={link.id}
          href={link.url}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(link.id);
          }}
          className="text-base font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-accent)]"
        >
          {link.Label}
        </a>
      ))}
    </nav>
  );
}
