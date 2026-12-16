"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import ProjectIllustration from "@/components/Helper/ProjectIllustration";
import Section from "@/components/shared/section";
import SectionHeading from "@/components/shared/section-heading";
import { CARD, CARD_PADDING, CHIP, CHIP_BASE, CHIP_LIST } from "@/lib/styles/surfaces";
import { CARD_TEXT, EYEBROW_TEXT, FEATURE_TITLE, SMALL_TEXT } from "@/lib/styles/typography";

const featuredWork = [
  {
    id: 1,
    index: "01/03",
    title: "Motorcycle Inventory Management System",
    company: "Nepware Pvt. Ltd. | Frontend Developer Intern",
    period: "Jan – Apr 2026",
    shortDesc:
      "Built a full inventory platform with purchase order lifecycle, role-based admin access, and CI/CD automation.",
    fullDesc:
      "Developed a comprehensive Motorcycle Inventory Management System at Nepware Pvt. Ltd. Implemented complete purchase order lifecycle management, Admin Job Card module with role-based access control, PDF export functionality using jsPDF and autotable, bulk delete operations, server-side filtering, notification polling system, toast notifications, and a full CI/CD pipeline using GitHub Actions and Vercel deployment. Stack: Next.js 14, TypeScript, Redux Toolkit, MongoDB.",
    tags: ["Next.js 14", "TypeScript", "Redux Toolkit", "MongoDB"],
    illustration: "dashboard",
  },
  {
    id: 2,
    index: "02/03",
    title: "PLMS/MentorAI Platform",
    company: "TechYatra Labs | Frontend Developer Trainee",
    period: "2025 – 2026",
    shortDesc:
      "Built TutorHub, 3-step booking flow, and Classroom module with Django REST API integration.",
    fullDesc:
      "Contributed to PLMS/MentorAI (PLMS-Frontend) at TechYatra Labs. Built the TutorHub listing and profile UI, implemented a 3-step booking modal flow (slot selection → confirmation → success). Integrated Django REST APIs using TanStack Query with a clean 3-layer architecture. Built the Classroom module from scratch including CalendarStrip, ClassCard, ClassDetail, and LiveBadge components. Fixed a critical infinite API-call loop. Also built the TechYatra Labs marketing site using Next.js 14 and Framer Motion.",
    tags: ["Next.js 14", "TanStack Query", "Django REST", "Framer Motion"],
    illustration: "pipeline",
  },
  {
    id: 3,
    index: "03/03",
    title: "FlyRank AI: Front-end AI Engineering Internship",
    company: "FlyRank AI | Front-end AI Engineer · Internship",
    period: "Jul 2026 – Sep 2026 · 3 months · Remote · Lalitpur, Nepal",
    shortDesc:
      "Completed two certification tracks at FlyRank AI. Built responsive, mobile-first UI components following storefront patterns (Shopify/Shopline-style). Completed structured AI Fluency training with hands-on use of Claude, ChatGPT, Gemini, and Perplexity. Applied AI-assisted workflows to frontend development, QA, and developer productivity.",
    fullDesc:
      "Completed two certification tracks at FlyRank AI. Built responsive, mobile-first UI components following storefront patterns (Shopify/Shopline-style). Completed structured AI Fluency training with hands-on use of Claude, ChatGPT, Gemini, and Perplexity. Applied AI-assisted workflows to frontend development, QA, and developer productivity.",
    certifications: [
      "FlyRank AI Internship: Front-end AI Engineering ✓",
      "General AI Fluency: Internship ✓",
    ],
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "AI-Assisted Dev",
      "Prompt Engineering",
      "General AI Fluency",
    ],
    illustration: "ai-review",
  },
];

export default function FeaturedWork() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Section id="featured-work">
      <SectionHeading
        eyebrow="Featured Work"
        title="Professional Projects"
        description="These case studies were built at real companies. Proprietary client work is not shown: these are the ones I can share."
      />

      <div className="flex flex-col gap-5">
        {featuredWork.map((work, index) => (
          <motion.div
            key={work.id}
            initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            className={`${CARD} overflow-hidden`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: illustration */}
              <div className={`${CARD_PADDING} flex items-center justify-center border-b border-accent/10 lg:border-b-0 lg:border-r`}>
                <div className="w-full">
                  <ProjectIllustration type={work.illustration} size="large" />
                </div>
              </div>

              {/* Right: content */}
              <div className={`${CARD_PADDING} flex flex-col justify-center`}>
                <span className={`${EYEBROW_TEXT} mb-2 font-semibold`}>{work.index}</span>
                <h3 className={`${FEATURE_TITLE} mb-2`}>{work.title}</h3>
                <p className="mb-1 text-base font-medium text-[var(--text-accent)]">{work.company}</p>
                <p className={`${SMALL_TEXT} mb-4`}>{work.period}</p>
                <p className={`${CARD_TEXT} mb-4`}>{work.shortDesc}</p>

                <div className={`${CHIP_LIST} mb-4`}>
                  {work.tags.map((tag) => (
                    <span key={tag} className={CHIP}>
                      {tag}
                    </span>
                  ))}
                </div>

                {work.certifications && (
                  <div className={`${CHIP_LIST} mb-4`}>
                    {work.certifications.map((certification) => (
                      <span
                        key={certification}
                        className={`${CHIP_BASE} border-[#22D3EE]/20 bg-[#22D3EE]/10 text-[#22D3EE]`}
                      >
                        {certification}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => toggleExpand(work.id)}
                  className="group/btn inline-flex w-fit items-center gap-2 text-base font-medium text-[var(--text-accent)] transition-all duration-300 hover:gap-3"
                >
                  <span>View details</span>
                  <BsArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>

                <AnimatePresence>
                  {expandedId === work.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className={`${CARD_TEXT} mt-4 border-t border-accent/20 pt-4`}>{work.fullDesc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
