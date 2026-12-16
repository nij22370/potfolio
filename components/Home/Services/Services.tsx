"use client";
import React from "react";
import { motion } from "framer-motion";

import Section from "@/components/shared/section";
import SectionHeading from "@/components/shared/section-heading";
import { CARD, CARD_GRID, CARD_HOVER, CARD_PADDING } from "@/lib/styles/surfaces";
import { CARD_TEXT, CARD_TITLE } from "@/lib/styles/typography";

const services = [
  {
    name: "Frontend Architecture",
    description: "Designing scalable, maintainable web applications using Next.js and React best practices."
  },
  {
    name: "Complex UI Systems",
    description: "Developing intricate user interfaces with complex state management and real-time updates."
  },
  {
    name: "API & Auth Integration",
    description: "Seamless integration of RESTful APIs, JWT authentication, and secure data handling."
  },
  {
    name: "Performance & SEO",
    description: "Optimizing web products for maximum speed, accessibility, and search engine visibility."
  }
];

const Services = () => {
  return (
    <Section id="services">
      <SectionHeading eyebrow="What I Do" title="Services" />

      <div className={`${CARD_GRID} md:grid-cols-2`}>
        {services.map((service, index) => (
          <motion.div
            key={service.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            className={`${CARD} ${CARD_PADDING} ${CARD_HOVER}`}
          >
            <h3 className={`${CARD_TITLE} mb-2`}>{service.name}</h3>
            <p className={CARD_TEXT}>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
