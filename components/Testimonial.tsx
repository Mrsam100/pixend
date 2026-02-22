"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  fadeUpVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import SectionLabel from "@/components/SectionLabel";

export default function Testimonial() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const quoteY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={sectionRef} className="bg-[#1a1a1a] py-20 sm:py-24 lg:py-32 border-t border-white/5 relative overflow-hidden">
      {/* Floating orb — hidden on small mobile */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-10 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-[#2563EB]/5 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left: label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel text="Clients Feedback" light />
          </motion.div>

          {/* Right: quote content */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Blue quote mark */}
            <motion.div
              style={{ y: quoteY }}
              variants={fadeUpVariants}
              className="mb-4 sm:mb-6 select-none leading-none"
              aria-hidden="true"
            >
              <span
                className="text-[#2563EB] font-bold"
                style={{ fontSize: "clamp(3rem, 8vw, 6rem)", fontFamily: "Georgia, serif", lineHeight: 0.8 }}
              >
                &ldquo;
              </span>
            </motion.div>

            {/* Quote text */}
            <motion.blockquote
              variants={fadeUpVariants}
              className="font-semibold text-white leading-snug mb-8 sm:mb-12"
              style={{ fontSize: "clamp(1.25rem, 3.5vw, 2.5rem)" }}
            >
              Outstanding design services! The team&apos;s creativity and
              attention to detail exceeded our expectations. With their unlimited
              design plan.
            </motion.blockquote>

            {/* Author */}
            <motion.div
              variants={fadeUpVariants}
              className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white/20 flex-shrink-0"
              >
                <Image
                  src="https://picsum.photos/seed/munib/100/100"
                  alt="Munib Naveed"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </motion.div>
              <div>
                <p className="text-white font-semibold text-sm sm:text-base">Munib Naveed</p>
                <p className="text-gray-400 text-xs sm:text-sm mt-0.5">CEO &amp; Founder of Framer</p>
              </div>
            </motion.div>

            {/* Navigation arrows — bigger touch targets on mobile */}
            <motion.div
              variants={fadeUpVariants}
              className="flex items-center justify-start sm:justify-end gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 sm:w-11 sm:h-11 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white active:text-white transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 sm:w-11 sm:h-11 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white active:text-white transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
