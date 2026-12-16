"use client";
import React from "react";
import { motion } from "framer-motion";
import { BsArrowUpRight, BsGithub, BsBoxArrowUpRight } from "react-icons/bs";
import ProjectIllustration from "@/components/Helper/ProjectIllustration";
import Section from "@/components/shared/section";
import SectionHeading from "@/components/shared/section-heading";
import { CARD, CARD_GRID, CARD_HOVER, CHIP, CHIP_LIST, ICON_BUTTON } from "@/lib/styles/surfaces";
import { CARD_TEXT, CARD_TITLE } from "@/lib/styles/typography";

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  tags: string[];
  github: string;
  live?: string;
  illustration: string;
  feature?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ScanPay: Mart POS & Payment Gateway",
    shortDesc:
      "Full mart POS system with QR/barcode generation, camera-based scanner, split-payment flow (equal & custom splits), and Nepal multi-gateway support. Generates one QR per person, tracks confirmations, and auto-generates receipt when total paid equals bill.",
    feature:
      "One QR per person: tracks confirmations and auto-generates receipt when total paid = bill.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "TanStack Query",
      "eSewa",
      "Khalti",
      "FonePay",
    ],
    github: "https://github.com/nij22370/scanpay",
    live: "https://scanpay-murex.vercel.app/",
    illustration: "dashboard",
  },
  {
    id: 2,
    title: "SwiftShip: Driver/Delivery Marketplace",
    shortDesc:
      "Solo-built full-stack delivery marketplace with role-based access (poster, driver, admin). Features real-time GPS tracking via Leaflet + OSRM, Pusher-powered live map and in-app chat, multi-step job posting with Zod validation, driver verification uploads, earnings dashboard, and Google OAuth + cookie-based JWT auth.",
    tags: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "Pusher",
      "Leaflet",
      "Redux Toolkit",
      "TanStack Query",
      "Zustand",
      "Auth.js",
    ],
    github: "https://github.com/nij22370/delivery",
    illustration: "architecture",
  },
  {
    id: 3,
    title: "Document/Barcode Scanner",
    shortDesc: "Decodes barcodes and PDF417, compiles PDF reports",
    tags: ["React", "FastAPI", "OpenCV"],
    github: "https://github.com/nij22370/Barcode",
    illustration: "barcode",
  },
  {
    id: 4,
    title: "SujhavMitra",
    shortDesc: "Recommendation API with JWT auth and modular endpoints",
    tags: ["Flask", "JWT", "MySQL"],
    github: "https://github.com/nij22370",
    illustration: "recommendation",
  },
  {
    id: 5,
    title: "Task Manager",
    shortDesc: "React + Vite app with Supabase auth and file uploads",
    tags: ["React", "Vite", "Supabase"],
    github: "https://github.com/nij22370/NextJS-Task-Manager",
    live: "https://next-js-task-manager-kappa.vercel.app/",
    illustration: "pipeline",
  },
  {
    id: 6,
    title: "This Portfolio",
    shortDesc: "Modern portfolio with Framer Motion animations",
    tags: ["Next.js", "React", "Framer Motion"],
    github: "https://github.com/nij22370/potfolio",
    illustration: "browser",
  },
  {
    id: 7,
    title: "AskAnthing: RAG Chatbot",
    shortDesc:
      "AI-powered chatbot using Retrieval-Augmented Generation. Indexes documents into Upstash Vector, retrieves relevant chunks at query time, and streams answers via Groq LLM.",
    tags: [
      "Next.js",
      "TypeScript",
      "Upstash Vector",
      "Upstash Redis",
      "Groq",
    ],
    github: "https://github.com/nij22370/askanthing",
    illustration: "browser",
  },
];

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Personal Projects"
        title="Things I've Built"
        description="Unlike the case studies above, these were built on my own time and are public: the links go straight to the repos."
      />

      <div className={`${CARD_GRID} md:grid-cols-2`}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            className={`${CARD} ${CARD_HOVER} group relative flex flex-col overflow-hidden`}
          >
            {/* GitHub link icon top-right */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className={`${ICON_BUTTON} absolute right-4 top-4 z-10 text-[var(--text-muted)] hover:text-[var(--text-accent)]`}
            >
              <BsArrowUpRight className="text-base" />
            </a>

            {/* Illustration panel */}
            <div className="p-6 pb-0">
              <ProjectIllustration type={project.illustration} size="small" />
            </div>

            {/* Card content */}
            <div className="flex flex-1 flex-col p-6 pt-5">
              <h3 className={`${CARD_TITLE} mb-2`}>{project.title}</h3>
              <p className={`${CARD_TEXT} mb-4`}>{project.shortDesc}</p>

              {project.feature && (
                <div className="mb-4 rounded-xl border border-accent/20 bg-accent/10 p-3 text-sm leading-relaxed text-[var(--text-accent)]">
                  <span className="font-semibold">Unique feature: </span>
                  {project.feature}
                </div>
              )}

              <div className={`${CHIP_LIST} mb-5`}>
                {project.tags.map((tag) => (
                  <span key={tag} className={CHIP}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-auto flex items-center gap-3 border-t border-accent/10 pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-heading)]"
                >
                  <BsGithub className="text-base" />
                  <span>GitHub</span>
                  <BsArrowUpRight className="-translate-x-1 text-sm opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                </a>
                {project.live && (
                  <>
                    <span className="text-[var(--color-text-tertiary)]/30">·</span>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/live inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-accent)] transition-colors duration-200 hover:text-[var(--text-heading)]"
                    >
                      <BsBoxArrowUpRight className="text-base" />
                      <span>Live Demo</span>
                      <BsArrowUpRight className="-translate-x-1 text-sm opacity-0 transition-all duration-200 group-hover/live:translate-x-0 group-hover/live:opacity-100" />
                    </a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
