"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { EYEBROW, SECTION_DESCRIPTION, SECTION_TITLE } from "@/lib/styles/typography";

export type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

/** Eyebrow, `h2` and optional description, with the shared reveal and the shared gap to the content below. */
export default function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={isCentered ? "mb-12 text-center" : "mb-12"}
    >
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className={SECTION_TITLE}>{title}</h2>
      {description && <p className={`${SECTION_DESCRIPTION} ${isCentered ? "mx-auto" : ""}`}>{description}</p>}
    </motion.div>
  );
}
