// Framer Motion variants used across the portfolio
// Sourced from motion_spec in the project brief

export const EASING = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASING } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.42, ease: EASING } },
};

export const staggerContainer = (stagger = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
});

export const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.42, ease: EASING } },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.42, ease: EASING } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.42, ease: EASING } },
};

export const heroHeadline = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASING } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.22, ease: EASING } },
};

export const cardHover = {
  rest: { scale: 1 },
  hover: { scale: 1.03, transition: { duration: 0.22, ease: EASING } },
};
