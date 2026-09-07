// Framer Motion Animation Variants
import type { Variants } from 'framer-motion';

// Fade In animations

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45 }
  }
};

export const fadeInSlowVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 }
  }
};

// Slide In from different directions

export const slideInFromLeftVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const }
  }
};

export const slideInFromRightVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const }
  }
};

export const slideInFromTopVariants = {
  hidden: { opacity: 0, y: -60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const }
  }
};

export const slideInFromBottomVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const }
  }
};

// Scale animations

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
};

export const scaleInSlowVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7 }
  }
};

// Rotate animations

export const rotateInVariants = {
  hidden: { opacity: 0, rotate: -6 },
  visible: {
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.55 }
  }
};

// Hero title animation

export const heroTitleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut' as const
    }
  }
};

// Badge animation

export const badgeVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: 'easeOut' as const
    }
  }
};

// Container animation with staggered children

export const containerVariants: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05
    }
  }
};

// Card hover animation

export const cardHoverVariants = {
  rest: {
    y: 0,
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
  },
  hover: {
    y: -6,
    boxShadow: '0 15px 30px rgba(59, 130, 246, 0.2)',
    transition: {
      duration: 0.2,
      ease: 'easeOut' as const
    }
  }
};

// Parallax scroll variants

export const parallaxVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.45
    }
  }
};

// Floating animation

export const floatingVariants = {
  float: {
    y: [0, -20, 0],
    transition: {
      duration: 4,
      ease: 'easeInOut',
      repeat: Infinity
    }
  }
};

// Glow pulse animation

export const glowPulseVariants = {
  pulse: {
    boxShadow: [
      '0 0 20px rgba(59, 130, 246, 0.5)',
      '0 0 40px rgba(59, 130, 246, 0.8)',
      '0 0 20px rgba(59, 130, 246, 0.5)'
    ],
    transition: {
      duration: 2,
      ease: 'easeInOut',
      repeat: Infinity
    }
  }
};

// Shimmer animation

export const shimmerVariants = {
  shimmer: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 3,
      ease: 'linear' as const,
      repeat: Infinity
    }
  }
};

// Bounce animation

export const bounceVariants = {
  bounce: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      ease: 'easeInOut'
    }
  }
};

// Text reveal animation

export const textRevealVariants = {
  hidden: {
    opacity: 0
  },
  visible: (custom: number) => ({
    opacity: 1,
    transition: {
      delay: custom * 0.04,
      duration: 0.4,
      ease: 'easeOut' as const
    }
  })
};

// Slide in with scale

export const slideScaleVariants = {
  hidden: {
    opacity: 0,
    x: 40,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const
    }
  }
};

// Flip card animation

export const flipVariants = {
  rest: {
    rotateY: 0
  },
  hover: {
    rotateY: 180,
    transition: {
      duration: 0.5
    }
  }
};

// Path draw animation

export const pathDrawVariants = {
  hidden: {
    pathLength: 0,
    opacity: 0
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 1.2
    }
  }
};

// Stagger container for list items

export const staggerContainerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

// Item animation for staggered lists

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const
    }
  }
};

// Side slide from left

export const sideSlideLeftVariants = {
  hidden: {
    opacity: 0,
    x: -80
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    }
  }
};

// Side slide from right

export const sideSlideRightVariants = {
  hidden: {
    opacity: 0,
    x: 80
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    }
  }
};

// Diagonal slide from top-left

export const diagonalSlideTopLeftVariants = {
  hidden: {
    opacity: 0,
    x: -60,
    y: -60
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const
    }
  }
};

// Diagonal slide from top-right

export const diagonalSlideTopRightVariants = {
  hidden: {
    opacity: 0,
    x: 60,
    y: -60
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const
    }
  }
};

// Diagonal slide from bottom-left

export const diagonalSlideBottomLeftVariants = {
  hidden: {
    opacity: 0,
    x: -60,
    y: 60
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const
    }
  }
};

// Diagonal slide from bottom-right

export const diagonalSlideBottomRightVariants = {
  hidden: {
    opacity: 0,
    x: 60,
    y: 60
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const
    }
  }
};

// Slide with rotation

export const slideRotateLeftVariants = {
  hidden: {
    opacity: 0,
    x: -60,
    rotate: -8
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.55
    }
  }
};

// Slide with rotation from right

export const slideRotateRightVariants = {
  hidden: {
    opacity: 0,
    x: 60,
    rotate: 8
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.55
    }
  }
};

// Skew and fade animation

export const skewVariants = {
  hidden: {
    opacity: 0,
    skewY: 6
  },
  visible: {
    opacity: 1,
    skewY: 0,
    transition: {
      duration: 0.5
    }
  }
};

// Expand and fade

export const expandVariants = {
  hidden: {
    opacity: 0,
    scale: 0.85
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5
    }
  }
};

// Blur fade animation

export const blurFadeVariants = {
  hidden: {
    opacity: 0,
    filter: 'blur(10px)'
  },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55
    }
  }
};

// Spring bounce slide from left

export const springBounceLeftVariants = {
  hidden: {
    opacity: 0,
    x: -80
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      type: 'spring',
      stiffness: 120,
      damping: 18
    }
  }
};

// Spring bounce slide from right

export const springBounceRightVariants = {
  hidden: {
    opacity: 0,
    x: 80
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      type: 'spring',
      stiffness: 120,
      damping: 18
    }
  }
};

// Stagger with side slide

export const staggerSideSlideLeftVariants = {
  hidden: {
    opacity: 0,
    x: -60
  },
  visible: (custom: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: custom * 0.07,
      duration: 0.45
    }
  })
};

// Stagger with side slide right

export const staggerSideSlideRightVariants = {
  hidden: {
    opacity: 0,
    x: 60
  },
  visible: (custom: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: custom * 0.07,
      duration: 0.45
    }
  })
};

// Stagger with alternate slides

export const staggerAlternateSlideVariants = {
  hidden: (custom: number) => ({
    opacity: 0,
    x: custom % 2 === 0 ? -60 : 60
  }),
  visible: (custom: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: custom * 0.07,
      duration: 0.45
    }
  })
};

// Roll in from left

export const rollInLeftVariants = {
  hidden: {
    opacity: 0,
    x: -100,
    rotate: -90
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.6
    }
  }
};

// Roll in from right

export const rollInRightVariants = {
  hidden: {
    opacity: 0,
    x: 100,
    rotate: 90
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.6
    }
  }
};

// Lift and fade animation

export const liftVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

// Drop animation

export const dropVariants = {
  hidden: {
    opacity: 0,
    y: -60
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      type: 'spring',
      stiffness: 140,
      damping: 18
    }
  }
};
