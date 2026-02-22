"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  fadeUpVariants,
  staggerContainerVariants,
  viewportOptions,
} from "@/lib/animations";
import { portfolioItems } from "@/lib/data";
import SectionLabel from "@/components/SectionLabel";

function TiltCard({ item, isTouchDevice }: { item: typeof portfolioItems[number]; isTouchDevice: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (isTouchDevice) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.article
      ref={cardRef}
      variants={fadeUpVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isTouchDevice ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group cursor-pointer"
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 mb-3 sm:mb-4 shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent flex items-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="flex items-center justify-between w-full text-white"
          >
            <span className="text-sm font-semibold">View Project</span>
            <motion.span
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
              whileHover={{ scale: 1.2, rotate: 45 }}
            >
              <ArrowUpRight size={18} />
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Card footer */}
      <div className="flex items-start justify-between px-1">
        <div>
          <p className="font-semibold text-sm sm:text-base text-[#111111] group-hover:text-[#2563EB] transition-colors duration-300">
            {item.title}
          </p>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">{item.category}</p>
        </div>
        <span className="text-xs sm:text-sm text-gray-400 font-medium flex items-center gap-1">
          <span className="hidden sm:inline w-4 h-px bg-gray-300" aria-hidden="true" />
          {item.year}
        </span>
      </div>
    </motion.article>
  );
}

export default function RecentWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerX = useTransform(scrollYProgress, [0, 0.5], [-30, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="bg-white py-20 sm:py-24 border-t border-gray-100"
      style={isTouchDevice ? undefined : { perspective: "1200px" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <motion.div
          style={{ x: headerX, opacity: headerOpacity }}
          className="mb-2"
        >
          <SectionLabel text="Recent Work" />
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid sm:grid-cols-2 gap-5 sm:gap-8"
        >
          {portfolioItems.map((item) => (
            <TiltCard key={item.id} item={item} isTouchDevice={isTouchDevice} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
