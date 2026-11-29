import { describe, expect, it } from 'vitest';
import { MOTION } from '@/constants/motion';
import { sceneProgress } from '@/components/motion/ScrollScene';
import { staggerDelay } from '@/utils/motion';

describe('motion helpers', () => {
  it('staggers siblings up to a limit', () => {
    expect(staggerDelay(0)).toBe(0);
    expect(staggerDelay(2)).toBe(2 * MOTION.staggerStepMs);
    expect(staggerDelay(99)).toBe(MOTION.staggerMaxMs);
    expect(staggerDelay(-1)).toBe(0);
  });

  it('measures pinned scroll progress between 0 and 1', () => {
    expect(sceneProgress('pin', 0, 2000, 800)).toBe(0);
    expect(sceneProgress('pin', -600, 2000, 800)).toBe(0.5);
    expect(sceneProgress('pin', -5000, 2000, 800)).toBe(1);
    expect(sceneProgress('pin', -100, 500, 800)).toBe(0);
  });

  it('measures parallax progress while an element crosses the viewport', () => {
    expect(sceneProgress('pass', 800, 400, 800)).toBe(0);
    expect(sceneProgress('pass', -400, 400, 800)).toBe(1);
  });
});
