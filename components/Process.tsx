"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  fadeUpVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { processSteps } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

const stepVariants = {
  hidden: { opacity: 0, y: 50, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={sectionRef} className="bg-white py-20 sm:py-24 lg:py-32 border-t border-gray-100 relative overflow-hidden">
      {/* Background parallax shape — hidden on small mobile */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [30, -30]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full border border-gray-100 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-10 sm:mb-14"
        >
          <SectionLabel text="Our Process" />
        </motion.div>

        {/* Bordered container with 3 centered columns */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="border border-gray-200 rounded-2xl overflow-hidden"
        >
          <div className="grid md:grid-cols-3">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={stepVariants}
                whileHover={{ backgroundColor: "rgba(37,99,235,0.02)", transition: { duration: 0.3 } }}
                className={`py-12 sm:py-16 md:py-20 lg:py-24 px-6 sm:px-8 text-center ${
                  index < 2 ? "md:border-r border-gray-200" : ""
                } ${
                  index < processSteps.length - 1 ? "border-b md:border-b-0 border-gray-200" : ""
                }`}
              >
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="block text-base sm:text-lg text-gray-400 font-medium mb-3 sm:mb-4 select-none"
                >
                  {step.number}
                </motion.span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#111111]">
                  {step.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
