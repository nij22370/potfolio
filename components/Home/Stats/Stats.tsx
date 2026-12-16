"use client";
import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

import Section from "@/components/shared/section";

// Real computable stats based on the data provided
const statsData = [
  { label: "Projects Shipped", value: 6 },
  { label: "Core Technologies", value: 14 },
  { label: "Internships Completed", value: 3 },
  { label: "Years Building", value: 2 },
];

const StatCounter = ({ value, label }: { value: number; label: string }) => {
  const [displayCount, setDisplayCount] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (!isInView) return;

    let animationFrame: number;
    const start = performance.now();
    const duration = 1500;

    const updateCount = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayCount(Math.round(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="text-4xl font-bold leading-none text-[var(--text-heading)] md:text-5xl">
          {displayCount}
        </span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="mt-2 text-base text-[var(--text-accent)]"
      >
        {label}
      </motion.p>
    </div>
  );
};

export default function Stats() {
  return (
    <Section className="border-y border-accent/10">
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {statsData.map((stat) => (
          <StatCounter key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </Section>
  );
}
