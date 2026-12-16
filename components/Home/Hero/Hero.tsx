"use client";
import React, { useEffect, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { scrollToSection } from "@/lib/scroll";
import ParticlesHero from "./ParticleBackground";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const handleViewWork = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection("projects");
  };

  return (
    <div id="home" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[var(--color-canvas)] py-24 text-[var(--color-text-primary)]">
      <ParticlesHero />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6">
        {/* Profile Image Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative group"
        >
          {/* Subtle glowing ring background */}
          <div 
            className="absolute -inset-2 bg-[#3E7BFA] rounded-[var(--radius-pill)] opacity-20 blur-xl group-hover:blur-2xl group-hover:opacity-40 transition-all duration-700"
          ></div>

          {/* Profile Image */}
          <Image
            src="/images/profile.jpg"
            alt="Profile picture"
            width={150}
            height={150}
            className="relative rounded-[var(--radius-pill)] border-2 border-[#3E7BFA]/30 object-cover transition-all duration-500 group-hover:scale-105 group-hover:border-[#3E7BFA]/60 z-10"
            priority
          />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="mt-8 text-center text-[40px] font-semibold leading-[1.1] tracking-[-1.2px] sm:text-[50px] md:text-[60px] lg:text-[84px]"
        >
          Hi, I&apos;m{" "}
          <span className="text-[var(--text-accent)]">Sandesh Dhakal</span>
        </motion.h1>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="mt-4 max-w-2xl text-center text-lg font-normal leading-relaxed text-[var(--color-text-secondary)]"
        >
          Frontend Developer based in Lalitpur, Nepal. I build responsive, interactive, and engaging digital experiences with Next.js, React, and TypeScript.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
          className="mt-8 flex w-full max-w-xs flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            onClick={handleViewWork}
            className="w-full cursor-pointer rounded-full bg-accent px-6 py-3 text-center text-base font-medium text-[var(--color-text-on-accent)] transition-all duration-300 hover:bg-accent-hover"
          >
            <span>View my work</span>
            <BsArrowRight className="inline-block ml-2 w-5 h-5" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/nij22370"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border border-accent/30 px-6 py-3 text-center text-base font-medium text-[var(--color-text-primary)] transition-all duration-300 hover:border-accent/60"
          >
            GitHub
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
