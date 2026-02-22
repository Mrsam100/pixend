import type { Variants } from "framer-motion";

// ── SCROLL REVEAL: Fade up ──
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ── SLIDE FROM LEFT ──
export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -50, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── SLIDE FROM RIGHT ──
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 50, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── SCALE UP from small ──
export const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── STAGGER CONTAINER ──
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

// ── FAST STAGGER ──
export const fastStaggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

// ── HERO WORD ANIMATION ──
export const heroWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: 25,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ── HERO CHARACTER ANIMATION ──
export const heroCharVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

// ── VIEWPORT OPTIONS ── (trigger earlier so mobile users see animations)
export const viewportOptions = {
  once: true,
  margin: "-60px",
} as const;

// ── CUSTOM SPRING for interactive elements ──
export const smoothSpring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};
