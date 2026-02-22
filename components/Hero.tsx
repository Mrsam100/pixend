"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Linkedin, Dribbble } from "lucide-react";
import {
  staggerContainerVariants,
  heroWordVariants,
} from "@/lib/animations";

const headingWords = [
  { text: "Ideas", line: 1 },
  { text: "Born,", line: 1 },
  { text: "Digitally", line: 1 },
  { text: "Brought", line: 2 },
  { text: "Alive", line: 2 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const arrowY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const arrowRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const line1 = headingWords.filter((w) => w.line === 1);
  const line2 = headingWords.filter((w) => w.line === 2);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-white flex flex-col justify-center pt-16 overflow-hidden"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating orb — hidden on small mobile for performance */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none hidden sm:block"
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <motion.div
        style={{ y: textY, opacity: heroOpacity, scale: heroScale }}
        className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full py-12 sm:py-16 lg:py-24 relative"
      >
        {/* Decorative arrow — parallax, desktop only */}
        <motion.div
          style={{ y: arrowY, rotate: arrowRotate }}
          initial={{ opacity: 0, rotate: -20, x: 30 }}
          animate={{ opacity: 1, rotate: 0, x: 0 }}
          transition={{ delay: 2.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-10 right-12 hidden lg:block animate-float"
          aria-hidden="true"
        >
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none" role="img">
            <rect x="1" y="1" width="70" height="70" rx="4" stroke="#d1d5db" strokeWidth="1.5" fill="none" />
            <path d="M52 20L20 52" stroke="#d1d5db" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M52 20L28 20" stroke="#d1d5db" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M52 20L52 44" stroke="#d1d5db" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Spinning ring — desktop only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="absolute -top-20 -left-20 w-60 h-60 border border-dashed border-gray-300 rounded-full animate-spin-slow pointer-events-none hidden md:block"
          aria-hidden="true"
        />

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-medium text-gray-500 mb-6 sm:mb-8 flex items-center gap-3"
        >
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ delay: 2.3, duration: 0.6 }}
            className="inline-block h-px bg-gray-400"
            aria-hidden="true"
          />
          Single Subscription Unlimited Design
        </motion.p>

        {/* Heading — word-by-word stagger */}
        <motion.h1
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="font-black leading-[1.05] mb-10 sm:mb-12 text-[#111111]"
          style={{ fontSize: "clamp(2.2rem, 7vw, 5.5rem)" }}
        >
          <span className="block">
            {line1.map((word, i) => (
              <motion.span
                key={`l1-${i}`}
                variants={heroWordVariants}
                className="inline-block mr-[0.22em]"
              >
                {word.text}
              </motion.span>
            ))}
          </span>
          <span className="block">
            {line2.map((word, i) => (
              <motion.span
                key={`l2-${i}`}
                variants={heroWordVariants}
                className="inline-block mr-[0.22em]"
              >
                {word.text}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 2.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.06, boxShadow: "0 20px 60px rgba(37,99,235,0.35)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold hover:bg-[#1d4ed8] transition-colors duration-200 shadow-lg shadow-blue-500/20 animate-pulse-glow"
          >
            Get Started Now
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight size={18} />
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Bottom social icons */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 w-full pb-8 sm:pb-10 relative">
        <div className="border-t border-gray-100 pt-5 sm:pt-6 flex items-center justify-between">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 3.0, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-px w-16 sm:w-24 bg-gray-200"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.6 }}
            className="flex items-center gap-2 sm:gap-3"
          >
            {[
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Dribbble, label: "Dribbble" },
            ].map(({ icon: Icon, label }) => (
              <motion.a
                key={label}
                href="#"
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                aria-label={label}
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <Icon size={15} />
              </motion.a>
            ))}
            <motion.a
              href="#"
              whileHover={{ y: -4, scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              aria-label="Behance"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors text-xs font-bold"
            >
              Be
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
