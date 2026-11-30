import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface CountUpProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function CountUp({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ triggerOnce: true });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState<number>(() =>
    prefersReducedMotion ? end : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(end);
      return;
    }

    if (!inView) return;

    if (duration <= 0) {
      setValue(end);
      return;
    }

    const decimals = Number.isInteger(end)
      ? 0
      : (end.toString().split('.')[1]?.length ?? 0);

    let rafId = 0;
    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = easedProgress * end;

      setValue(
        decimals === 0
          ? Math.round(current)
          : Number(current.toFixed(decimals))
      );

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [end, duration, inView, prefersReducedMotion]);

  const displayValue = prefersReducedMotion ? end : value;

  return (
    <span
      ref={ref}
      className={['tabular-nums', className].filter(Boolean).join(' ')}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
