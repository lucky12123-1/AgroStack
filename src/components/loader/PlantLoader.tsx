import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import logo from '../../assets/logo.png';

const SESSION_STORAGE_KEY = 'agrostack-loader-shown';

interface PlantLoaderProps {
  onComplete?: () => void;
}

const progressVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.9,
      delay: 0.5,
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

    const exitTimer = window.setTimeout(() => setIsExiting(true), 1700);
    const doneTimer = window.setTimeout(finishLoader, 2100);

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
        <img src={logo} alt="AgroStack" className="h-20 w-auto" />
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
        <motion.img
          src={logo}
          alt="AgroStack"
          className="h-24 w-auto"
          initial={{ opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 18,
            duration: 0.8,
          }}
        />

        {/* Thin progress line */}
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
