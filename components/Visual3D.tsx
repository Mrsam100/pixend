"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Visual3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.05]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 0, 0, 0.3]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.3],
    ["inset(8% 8% 8% 8%)", "inset(0% 0% 0% 0%)"]
  );

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.section
        style={{ clipPath }}
        className="w-full relative overflow-hidden bg-[#e8edf2] aspect-[4/3] sm:aspect-video lg:aspect-[21/9]"
      >
        <motion.div
          style={{ scale: imgScale, y: imgY }}
          className="absolute inset-0"
        >
          <Image
            src="https://picsum.photos/seed/3dmachine/1400/600"
            alt="Pixend 3D Design Visual"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Dark overlay that fades based on scroll */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black pointer-events-none"
          aria-hidden="true"
        />

        {/* Animated scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-white/30 pointer-events-none"
          style={{
            top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
          }}
          aria-hidden="true"
        />
      </motion.section>
    </div>
  );
}
