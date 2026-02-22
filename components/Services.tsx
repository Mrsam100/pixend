"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  fadeUpVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { services } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* Inline SVG icons matching the screenshot's detailed line-art style */
function ServiceIcon({ name }: { name: string }) {
  const cls = "stroke-white/80 group-hover:stroke-white transition-colors duration-300";

  if (name === "Layers")
    return (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className={cls} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Monitor with design tool */}
        <rect x="6" y="6" width="40" height="28" rx="3" />
        <path d="M6 28h40" />
        <path d="M22 34h8v6h-8z" />
        <path d="M18 40h16" />
        {/* Design elements inside screen */}
        <rect x="12" y="12" width="12" height="10" rx="1" />
        <circle cx="35" cy="14" r="3" />
        <path d="M30 22h10" />
        <path d="M30 18h6" />
      </svg>
    );

  if (name === "Code2")
    return (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className={cls} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Monitor with code */}
        <rect x="6" y="6" width="40" height="28" rx="3" />
        <path d="M6 28h40" />
        <path d="M22 34h8v6h-8z" />
        <path d="M18 40h16" />
        {/* Code brackets inside screen */}
        <path d="M20 15l-5 5 5 5" />
        <path d="M32 15l5 5-5 5" />
        <path d="M28 13l-4 14" />
      </svg>
    );

  if (name === "Smartphone")
    return (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className={cls} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Phone frame */}
        <rect x="14" y="4" width="24" height="44" rx="4" />
        <path d="M14 12h24" />
        <path d="M14 38h24" />
        {/* Screen content */}
        <rect x="19" y="17" width="14" height="6" rx="1" />
        <path d="M19 27h14" />
        <path d="M19 31h8" />
        {/* Home button */}
        <circle cx="26" cy="42" r="2" />
      </svg>
    );

  // TrendingUp — marketing/growth
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className={cls} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Chart frame */}
      <rect x="6" y="6" width="40" height="34" rx="3" />
      <path d="M6 34h40" />
      {/* Growth chart line */}
      <path d="M14 28l8-8 6 4 10-12" />
      <path d="M34 12h4v4" />
      {/* Bar chart */}
      <path d="M14 44v-4" />
      <path d="M22 44v-6" />
      <path d="M30 44v-3" />
      <path d="M38 44v-5" />
    </svg>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="services" ref={sectionRef} className="bg-[#1a1a1a] py-20 sm:py-24 lg:py-32 relative overflow-hidden">
      {/* Parallax gradient orbs — hidden on small mobile for performance */}
      <motion.div
        style={{ y: bgY }}
        className="absolute -top-40 -left-40 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#2563EB]/5 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 30]) }}
        className="absolute -bottom-20 -right-20 w-52 sm:w-80 h-52 sm:h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-10 sm:mb-16"
        >
          <SectionLabel text="Our Services" light />
        </motion.div>

        {/* 2x2 grid with visible divider lines */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="grid sm:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  transition: { duration: 0.3 },
                }}
                className={`p-6 sm:p-10 md:p-12 lg:p-16 group ${
                  /* Right border on left column items */
                  index % 2 === 0 ? "sm:border-r border-white/10" : ""
                } ${
                  /* Bottom border on all except last two (desktop) / all except last (mobile) */
                  index < 2 ? "border-b border-white/10" : ""
                } ${
                  /* On mobile single-col, also add bottom border for 3rd item */
                  index === 2 ? "border-b sm:border-b-0 border-white/10" : ""
                }`}
              >
                {/* Icon — smaller on mobile */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="mb-6 sm:mb-10 [&_svg]:w-10 [&_svg]:h-10 sm:[&_svg]:w-[52px] sm:[&_svg]:h-[52px]"
                >
                  <ServiceIcon name={service.icon} />
                </motion.div>

                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3 sm:mb-4 group-hover:text-[#2563EB] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
