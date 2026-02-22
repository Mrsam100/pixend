"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import {
  fadeUpVariants,
  slideLeftVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { pricingFeatures } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

const featureVariants = {
  hidden: { opacity: 0, x: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="bg-[#f5f5f5] py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background parallax circle — hidden on mobile */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [50, -50]) }}
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-blue-50 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid lg:grid-cols-[1fr_auto] gap-10 sm:gap-16 lg:gap-24 items-start"
        >
          {/* Left column */}
          <div>
            <motion.div variants={slideLeftVariants} className="mb-6 sm:mb-8">
              <SectionLabel text="Pricing" />
            </motion.div>

            <motion.h2
              variants={fadeUpVariants}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] mb-4 sm:mb-6"
            >
              Monthly Pack
            </motion.h2>

            <motion.p
              variants={fadeUpVariants}
              className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl"
            >
              Unlock unlimited design services with a single, all-inclusive
              subscription. Get access to top-tier design expertise, unlimited
              revisions, and a quick turnaround time&mdash;all for a flat monthly fee.
            </motion.p>

            {/* Price */}
            <motion.div variants={fadeUpVariants} className="mb-8 sm:mb-10">
              <motion.span
                initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-black text-[#111111] inline-block"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                $4,990
              </motion.span>
              <span className="text-gray-400 text-base sm:text-lg ml-1 font-medium">
                /Month
              </span>
            </motion.div>

            <motion.div variants={fadeUpVariants}>
              <motion.a
                href="#contact"
                whileHover={{
                  scale: 1.06,
                  boxShadow: "0 20px 60px rgba(37,99,235,0.35)",
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-7 sm:px-8 py-3.5 sm:py-4 bg-[#2563EB] text-white rounded-full text-sm sm:text-base font-semibold hover:bg-[#1d4ed8] transition-colors duration-200 shadow-lg shadow-blue-500/20"
              >
                Get Started Now
              </motion.a>
            </motion.div>
          </div>

          {/* Right column — feature list */}
          <div className="lg:pt-16">
            <motion.p
              variants={fadeUpVariants}
              className="text-lg sm:text-xl font-bold text-[#111111] mb-6 sm:mb-10"
            >
              Features
            </motion.p>
            <motion.ul
              variants={staggerContainerVariants}
              className="space-y-5 sm:space-y-7"
            >
              {pricingFeatures.map((feature) => (
                <motion.li
                  key={feature}
                  variants={featureVariants}
                  className="flex items-center gap-3 sm:gap-4 group"
                >
                  <Check
                    size={20}
                    strokeWidth={2.5}
                    className="text-[#2563EB] flex-shrink-0"
                  />
                  <span className="text-[#111111] font-medium text-sm sm:text-base">
                    {feature}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
