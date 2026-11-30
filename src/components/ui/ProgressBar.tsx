import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type ProgressStatus = 'good' | 'low' | 'dry';

export interface ProgressBarProps {
  value: number;
  status: ProgressStatus;
  label: string;
  animated?: boolean;
  className?: string;
}

const statusFillClasses: Record<ProgressStatus, string> = {
  good: 'bg-status-good',
  low: 'bg-status-low',
  dry: 'bg-status-dry',
};

export function ProgressBar({
  value,
  status,
  label,
  animated = true,
  className = '',
}: ProgressBarProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ triggerOnce: true });
  const prefersReducedMotion = useReducedMotion();

  const clampedValue = Math.min(100, Math.max(0, value));
  const shouldAnimate = animated && !prefersReducedMotion;
  const targetWidth = `${clampedValue}%`;

  return (
    <div ref={ref} className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="font-heading font-semibold tabular-nums text-body">
          {Math.round(clampedValue)}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clampedValue)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
      >
        {shouldAnimate ? (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: inView ? targetWidth : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={['h-full rounded-full', statusFillClasses[status]]
              .filter(Boolean)
              .join(' ')}
          />
        ) : (
          <div
            style={{ width: targetWidth }}
            className={['h-full rounded-full', statusFillClasses[status]]
              .filter(Boolean)
              .join(' ')}
          />
        )}
      </div>
    </div>
  );
}
