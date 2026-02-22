"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  fadeUpVariants,
  slideLeftVariants,
  slideRightVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { clientLogosRow1, clientLogosRow2 } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

function LogoCard({ text }: { text: string }) {
  return (
    <div className="flex-shrink-0 w-36 h-20 sm:w-48 sm:h-24 md:w-56 md:h-28 bg-[#f0f3f7] rounded-xl flex items-center justify-center mx-1.5 sm:mx-2">
      <span className="text-[#3d5a73] font-extrabold text-base sm:text-xl md:text-2xl tracking-wide select-none">
        {text}
      </span>
    </div>
  );
}

export default function AboutUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // Duplicate arrays for seamless loop
  const row1Doubled = [...clientLogosRow1, ...clientLogosRow1];
  const row2Doubled = [...clientLogosRow2, ...clientLogosRow2];

  return (
    <section id="about" ref={sectionRef} className="bg-white py-20 sm:py-24 relative overflow-hidden">
      {/* Parallax background dot — hidden on mobile */}
      <motion.div
        style={{ y: bgY }}
        className="absolute top-20 -right-20 w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-blue-50 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 sm:gap-12 lg:gap-16 items-start mb-14 sm:mb-20">
          {/* Left: label only */}
          <motion.div
            variants={slideLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <SectionLabel text="About Us" />
          </motion.div>

          {/* Right: content */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Rating logos */}
            <motion.div
              variants={slideRightVariants}
              className="flex flex-wrap items-center gap-5 mb-10"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-100"
              >
                <span className="text-lg font-extrabold">
                  <span className="text-orange-500">Hub</span>
                  <span className="text-gray-800">Sp</span>
                  <span className="text-orange-500">o</span>
                  <span className="text-gray-800">t</span>
                </span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg border border-gray-100"
              >
                <span className="text-lg font-extrabold text-gray-800">Clutch</span>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-base font-bold text-[#111111]">4.9</span>
                  <span className="text-sm text-gray-400">/5.0</span>
                </div>
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 500 }}
                      className="text-orange-500 text-sm"
                      aria-hidden="true"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="text-[#111111] font-medium leading-snug mb-10"
              style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
            >
              We have put together a special combination of strategy, marketing,
              design, and digital expertise. design, and digital expertise.
            </motion.p>

            <motion.div variants={fadeUpVariants}>
              <motion.a
                href="#about"
                whileHover={{ scale: 1.06, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 sm:px-7 py-2.5 sm:py-3 text-sm font-semibold text-[#111111] border border-[#111111] rounded-full hover:bg-[#111111] hover:text-white active:bg-[#111111] active:text-white transition-colors duration-200"
              >
                Read More
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Logo marquee — full width, outside container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3 sm:space-y-4 mt-4"
        aria-hidden="true"
      >
        {/* Row 1 — scrolls left */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee w-max">
            {row1Doubled.map((logo, i) => (
              <LogoCard key={`r1-${i}`} text={logo} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee-reverse w-max">
            {row2Doubled.map((logo, i) => (
              <LogoCard key={`r2-${i}`} text={logo} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
