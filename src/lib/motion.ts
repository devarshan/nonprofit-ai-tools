/** Shared Framer Motion presets; respect prefers-reduced-motion via hooks in components. */
export const motionDuration = 0.35;

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDuration, ease: easeOut },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};
