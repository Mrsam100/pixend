"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  fadeUpVariants,
  slideLeftVariants,
  staggerContainerVariants,
  fastStaggerVariants,
  viewportOptions,
} from "@/lib/animations";
import { socialLinks } from "@/lib/data";

const linkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const emailX = useTransform(scrollYProgress, [0, 0.5], [-60, 0]);
  const emailOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <footer id="contact" ref={footerRef} className="bg-[#111111] text-white relative overflow-hidden">
      {/* Decorative parallax orb — hidden on mobile */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [40, -40]) }}
        className="absolute top-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#2563EB]/5 blur-3xl pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-6 sm:pb-8 relative">
        {/* Top: Let's Talk + large email */}
        <div className="mb-10 sm:mb-16 pb-10 sm:pb-16 border-b border-white/10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 tracking-wide"
          >
            Let&apos;s Talk
          </motion.p>

          <motion.a
            style={{ x: emailX, opacity: emailOpacity, fontSize: "clamp(1.5rem, 7vw, 5.5rem)", lineHeight: 1.05 }}
            href="mailto:hello@pixend.com"
            className="block font-black text-white hover:text-[#2563EB] active:text-[#2563EB] transition-colors duration-300 break-all sm:break-words"
            whileHover={{ x: 8 }}
          >
            hello@pixend.com
          </motion.a>
        </div>

        {/* Middle: info columns + social links */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-16"
        >
          {/* Job Application */}
          <motion.div variants={slideLeftVariants}>
            <h4 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">
              Job Application
            </h4>
            <motion.a
              href="mailto:apply@pixend.com"
              whileHover={{ x: 4, color: "#fff" }}
              className="text-gray-300 text-sm hover:text-white transition-colors inline-block"
            >
              apply@pixend.com
            </motion.a>
          </motion.div>

          {/* Office Address */}
          <motion.div variants={fadeUpVariants}>
            <h4 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">
              Office Address
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              2464 Royal Ln. Mesa,
              <br />
              New Jersey 45463
            </p>
          </motion.div>

          {/* Phone Number */}
          <motion.div variants={fadeUpVariants}>
            <h4 className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">
              Phone Number
            </h4>
            <motion.a
              href="tel:+13420000000"
              whileHover={{ x: 4, color: "#fff" }}
              className="text-gray-300 text-sm hover:text-white transition-colors inline-block"
            >
              342-000-0000
            </motion.a>
          </motion.div>

          {/* Social links — fast stagger */}
          <motion.div variants={fadeUpVariants}>
            <motion.ul
              variants={fastStaggerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {socialLinks.map((link) => (
                <motion.li key={link.label} variants={linkVariants}>
                  <motion.a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-gray-300 text-sm hover:text-white transition-colors group"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <motion.span
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ rotate: 45 }}
                    >
                      <ArrowUpRight size={13} />
                    </motion.span>
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        {/* Bottom copyright bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="text-lg sm:text-xl font-black tracking-tight hover:text-[#2563EB] transition-colors"
          >
            Pixend
          </motion.a>
          <p className="text-gray-500 text-xs sm:text-sm text-center">
            &copy; 2024 Inuvik Hub All Right Reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
