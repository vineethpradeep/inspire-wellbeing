import { MOTION } from '@/constants/motion';

/** Delay for the nth staggered sibling. Plain module so server and client components can both use it. */
export function staggerDelay(index: number): number {
  return Math.min(Math.max(index, 0) * MOTION.staggerStepMs, MOTION.staggerMaxMs);
}

/** Frame-rate independent easing of one value towards another. */
export function approach(current: number, target: number, elapsedMs: number, timeConstantMs: number): number {
  const next = current + (target - current) * (1 - Math.exp(-elapsedMs / timeConstantMs));
  return Math.abs(target - next) < 0.001 ? target : next;
}
