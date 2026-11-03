/**
 * Premium Animation Variants for Framer Motion
 * Centrally managed to ensure brand consistency and "Premium" feel.
 */

import { Variants } from 'framer-motion';

export const premiumVariants: { [key: string]: Variants | any } = {
  // Cascading entry for container children
  staggeredContainer: {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  },

  // Snappy "reveal" from bottom with custom Bezier easing
  fadeInUp: {
    initial: {
      // No opacity: 0 — server-rendered content must stay visible before JS loads.
      y: 25,
      scale: 0.96
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as any, 
      },
    },
  },

  // High-end spring-based hover for cards
  hoverCard: {
    hover: {
      y: -8,
      scale: 1.03,
      rotate: 0.5,
      boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    } as any,
    tap: {
      scale: 0.98,
      rotate: 0,
      transition: { type: "spring", stiffness: 400, damping: 25 },
    },
  },

  // Subtle magnetic attraction for drop zones or specialized items
  magneticPull: {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  },

  // List item slide-in from right
  slideInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as any,
      }
    }
  },

  // Modal / Pure Scale entry
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.34, 1.56, 0.64, 1] as any,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 }
    }
  }
};
