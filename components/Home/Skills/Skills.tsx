"use client";
import React from "react";
import { motion } from "framer-motion";

import Section from "@/components/shared/section";
import SectionHeading from "@/components/shared/section-heading";
import { CARD, CARD_GRID, CARD_PADDING, CHIP, CHIP_LIST } from "@/lib/styles/surfaces";
import { CARD_TITLE } from "@/lib/styles/typography";

const skillCategories = [
  {
    category: "Core",
    skills: ["Next.js", "React", "TypeScript", "JavaScript"]
  },
  {
    category: "State & Data",
    skills: ["Redux Toolkit", "TanStack Query", "Zustand", "Supabase"]
  },
  {
    category: "UI",
    skills: ["Tailwind CSS", "Shadcn UI", "Framer Motion", "jsPDF"]
  },
  {
    category: "Forms & Validation",
    skills: ["React Hook Form", "Zod"]
  },
  {
    category: "Backend",
    skills: ["Flask", "Python", "Node.js"]
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL"]
  },
  {
    category: "Tooling",
    skills: ["Git", "GitHub Actions", "Vercel CI/CD", "Postman", "Pusher", "Leaflet", "Auth.js"]
  }
];

const Skills = () => {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Tech Stack" title="Skills & Technologies" />

      <div className={`${CARD_GRID} md:grid-cols-2`}>
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1, ease: "easeOut" }}
            className={`${CARD} ${CARD_PADDING} hover:-translate-y-0.5 transition-all duration-300`}
          >
            <h3 className={`${CARD_TITLE} mb-4`}>{category.category}</h3>
            <div className={CHIP_LIST}>
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: skillIndex * 0.03, ease: "easeOut" }}
                  className={`${CHIP} hover:bg-accent/20 transition-all duration-300`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
