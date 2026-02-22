"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Plus } from "lucide-react";
import {
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { faqItems } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const labelY = useTransform(scrollYProgress, [0, 0.5], [40, 0]);

  const toggle = useCallback((id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 sm:py-24 border-t border-gray-100 relative overflow-hidden">
      {/* Subtle background shape — hidden on mobile */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [20, -20]) }}
        className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-blue-50/50 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 sm:gap-12 lg:gap-16">
          {/* Left: label */}
          <motion.div
            style={{ y: labelY }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="Common Questions" />
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            role="region"
            aria-label="Frequently asked questions"
          >
            {faqItems.map((item, index) => {
              const isOpen = openId === item.id;
              const contentId = `faq-content-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`border-b border-gray-200 ${
                    index === 0 ? "border-t" : ""
                  }`}
                >
                  <h3>
                    <motion.button
                      id={triggerId}
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="w-full flex items-center justify-between py-4 sm:py-5 text-left hover:opacity-80 active:opacity-70 transition-opacity min-h-[48px]"
                    >
                      <span className="font-medium text-[#111111] pr-4 sm:pr-6 text-sm sm:text-[15px]">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.1 : 1 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className={`flex-shrink-0 p-1 transition-colors duration-200 ${
                          isOpen ? "text-[#2563EB]" : "text-gray-400"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={18} />
                      </motion.span>
                    </motion.button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={contentId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: {
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.25, delay: 0.1 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: {
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.15 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial={{ y: -10 }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-gray-500 text-sm leading-relaxed pb-4 sm:pb-5"
                        >
                          {item.answer}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
