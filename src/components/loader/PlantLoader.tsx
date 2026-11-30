import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_STORAGE_KEY = 'agrostack-loader-shown';

interface PlantLoaderProps {
  onComplete?: () => void;
}

const potVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 16,
      duration: 0.6,
      delay: 0,
    },
  },
};

const stemVariants: Variants = {
  hidden: { strokeDashoffset: 18, opacity: 0 },
  visible: {
    strokeDashoffset: 0,
    opacity: 1,
    transition: {
      strokeDashoffset: {
        duration: 0.8,
        delay: 0.4,
        ease: 'easeOut',
      },
      opacity: {
        duration: 0.08,
        delay: 0.4,
      },
    },
  },
};

const leftLeafVariants: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -18 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      delay: 0.8,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
};

const rightLeafVariants: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      delay: 0.8,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
};

const wordmarkVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 1.4,
      ease: 'easeOut',
    },
  },
};

const progressVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      delay: 1.8,
      ease: 'easeInOut',
    },
  },
};

function hasLoaderShownInSession(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function markLoaderShownInSession(): void {
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage errors in private browsing or restricted contexts
  }
}

export function PlantLoader({ onComplete }: PlantLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [alreadyShown] = useState<boolean>(() => hasLoaderShownInSession());
  const [isExiting, setIsExiting] = useState(false);

  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishLoader = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    markLoaderShownInSession();
    onCompleteRef.current?.();
  }, []);

  useEffect(() => {
    if (alreadyShown) {
      finishLoader();
      return;
    }

    const safetyTimer = window.setTimeout(finishLoader, 4000);

    if (reducedMotion) {
      const fadeOutTimer = window.setTimeout(() => setIsExiting(true), 200);
      const doneTimer = window.setTimeout(finishLoader, 400);

      return () => {
        window.clearTimeout(safetyTimer);
        window.clearTimeout(fadeOutTimer);
        window.clearTimeout(doneTimer);
      };
    }

    const exitTimer = window.setTimeout(() => setIsExiting(true), 2400);
    const doneTimer = window.setTimeout(finishLoader, 2800);

    return () => {
      window.clearTimeout(safetyTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [alreadyShown, finishLoader, reducedMotion]);

  if (alreadyShown) {
    return null;
  }

  if (reducedMotion) {
    return (
      <motion.div
        role="status"
        aria-label="Loading AgroStack"
        aria-live="polite"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-page"
      >
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M27.5 33H17L22 55H42L47 33H36.5"
            stroke="#5A9363"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 39V23"
            stroke="#5A9363"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M31.5 23.5C22.8 23.5 16.8 18.2 16 9.5C24.7 10.2 30.2 15.5 31.5 23.5Z"
            fill="#5A9363"
          />
          <path
            d="M32.5 23.5C41.2 23.5 47.2 18.2 48 9.5C39.3 10.2 33.8 15.5 32.5 23.5Z"
            fill="#5A9363"
          />
        </svg>
        <span className="mt-4 font-heading text-2xl font-bold tracking-tight text-primary">
          AgroStack
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      role="status"
      aria-label="Loading AgroStack"
      aria-live="polite"
      initial={{ opacity: 1, y: 0 }}
      animate={isExiting ? { opacity: 0, y: -32 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-page"
    >
      <div className="flex flex-col items-center">
        <svg
          width="72"
          height="72"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 1. Outlined trapezoid pot */}
          <motion.path
            d="M27.5 33H17L22 55H42L47 33H36.5"
            stroke="#5A9363"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={potVariants}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: '32px 44px' }}
          />

          {/* 2. Stem drawing upward via stroke-dashoffset */}
          <motion.path
            d="M32 40V22"
            stroke="#5A9363"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={18}
            variants={stemVariants}
            initial="hidden"
            animate="visible"
          />

          {/* 3. Twin leaves unfurling with slight overshoot */}
          <motion.path
            d="M31.5 23.5C22.8 23.5 16.8 18.2 16 9.5C24.7 10.2 30.2 15.5 31.5 23.5Z"
            fill="#5A9363"
            variants={leftLeafVariants}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: '31.5px 23.5px' }}
          />
          <motion.path
            d="M32.5 23.5C41.2 23.5 47.2 18.2 48 9.5C39.3 10.2 33.8 15.5 32.5 23.5Z"
            fill="#5A9363"
            variants={rightLeafVariants}
            initial="hidden"
            animate="visible"
            style={{ transformOrigin: '32.5px 23.5px' }}
          />
        </svg>

        {/* 4. AgroStack wordmark */}
        <motion.span
          variants={wordmarkVariants}
          initial="hidden"
          animate="visible"
          className="mt-4 font-heading text-2xl font-bold tracking-tight text-primary"
        >
          AgroStack
        </motion.span>

        {/* 5. Thin progress line */}
        <div className="mt-5 h-0.5 w-32 overflow-hidden rounded-full bg-card-border">
          <motion.div
            variants={progressVariants}
            initial="hidden"
            animate="visible"
            className="h-full w-full origin-left bg-leaf"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default PlantLoader;
