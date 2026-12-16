"use client";
import React from "react";
import { BiEnvelope, BiMap } from "react-icons/bi";
import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import Section from "@/components/shared/section";
import SectionHeading from "@/components/shared/section-heading";
import { CARD, CARD_PADDING, ICON_BUTTON } from "@/lib/styles/surfaces";
import { CARD_TEXT, CARD_TITLE } from "@/lib/styles/typography";

import { ContactForm } from "./ContactForm";

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading eyebrow="Contact" title="Get in Touch" />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        {/* Left side */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h3 className={CARD_TITLE}>Let&apos;s work together</h3>
            <p className={CARD_TEXT}>
              I&apos;m comfortable working collaboratively in cross-functional teams and async remote environments.
            </p>
            <p className={CARD_TEXT}>
              I&apos;m currently available for freelance work and full-time opportunities. If you have a project in
              mind or just want to chat, feel free to reach out.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <BiEnvelope className="h-6 w-6 text-[var(--text-accent)]" />
              <a
                href="mailto:sandeshd531@gmail.com"
                className="text-base text-[var(--text-accent)] transition-colors hover:text-[var(--text-heading)]"
              >
                sandeshd531@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <BiMap className="h-6 w-6 text-[var(--text-accent)]" />
              <span className="text-base text-[var(--text-body)]">Lalitpur, Nepal</span>
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href="https://github.com/nij22370"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={ICON_BUTTON}
            >
              <FaGithub className="text-xl text-[var(--text-heading)]" />
            </a>
            <a
              href="https://www.linkedin.com/in/sandesh-dhakal-432420365"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={ICON_BUTTON}
            >
              <FaLinkedinIn className="text-xl text-[var(--text-heading)]" />
            </a>
          </div>
        </div>

        {/* Right side: form */}
        <div className={`${CARD} ${CARD_PADDING}`}>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
