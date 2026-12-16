"use client";
import React from "react";
import { motion } from "framer-motion";
import { BiFootball, BiTrophy, BiMusic, BiMap, BiBrain } from "react-icons/bi";

import Section from "@/components/shared/section";
import { CARD, CARD_GRID, CARD_PADDING } from "@/lib/styles/surfaces";
import { CARD_TEXT, CARD_TITLE, EYEBROW_TEXT, SECTION_HEADER_GAP } from "@/lib/styles/typography";

const interests = [
  {
    icon: BiBrain,
    title: "AI-Assisted Development",
    description: "Passionate about integrating AI tools into frontend workflows, actively using Claude, ChatGPT, Gemini, and Perplexity for development, QA, and productivity."
  },
  {
    icon: BiFootball,
    title: "Football",
    description: "Passionate supporter of Lionel Messi and following his legendary career."
  },
  {
    icon: BiTrophy,
    title: "Cricket & UFC",
    description: "Keenly follows IPL cricket matches and Ultimate Fighting Championship events."
  },
  {
    icon: BiMusic,
    title: "Music",
    description: "Enjoys exploring various music genres and discovering new artists."
  },
  {
    icon: BiMap,
    title: "Travel",
    description: "Loves exploring new destinations and experiencing different cultures."
  }
];

export default function OffTheClock() {
  return (
    <Section id="off-the-clock">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`${EYEBROW_TEXT} ${SECTION_HEADER_GAP} text-center`}
      >
        Clocked Out
      </motion.p>

      <div className={`${CARD_GRID} md:grid-cols-2 lg:grid-cols-4`}>
        {interests.map((interest, index) => (
          <motion.div
            key={interest.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            className={`${CARD} ${CARD_PADDING} flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1`}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: [0, 1.1, 1] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.2, ease: "easeOut" }}
              className="mb-4 text-5xl text-[var(--text-accent)]"
            >
              <interest.icon />
            </motion.div>
            <h3 className={`${CARD_TITLE} mb-2`}>{interest.title}</h3>
            <p className={CARD_TEXT}>{interest.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
