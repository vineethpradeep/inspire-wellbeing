import { cn } from '@/utils/cn';
import styles from './Artwork.module.css';

/**
 * Original line drawing of a leafy stem, made for this project. Decorative: hidden from
 * assistive technology, coloured by "currentColor" and drawn in once when it appears.
 */
export function BotanicalArtwork({ className, draw = true }: { className?: string; draw?: boolean }) {
  return (
    <svg className={cn(styles.art, draw && styles.draw, className)} viewBox="0 0 200 260" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength="1" d="M104 254C96 196 98 128 120 44" />
        <path pathLength="1" d="M120 44c-4-20 6-32 22-38 6 18-2 34-22 38Z" />
        <path pathLength="1" d="M113 76C86 74 70 58 66 32c28 2 46 18 47 44Z" />
        <path pathLength="1" d="M109 100c8-28 30-42 60-40-6 30-28 44-60 40Z" />
        <path pathLength="1" d="M103 138C70 142 46 126 36 96c34-6 60 10 67 42Z" />
        <path pathLength="1" d="M101 162c12-32 40-46 76-40-10 34-40 48-76 40Z" />
        <path pathLength="1" d="M100 204c-34 6-62-8-76-40 36-10 66 6 76 40Z" />
        <path pathLength="1" d="M101 220c14-26 40-36 70-28-12 28-38 38-70 28Z" />
        <path pathLength="1" d="M113 76 82 46M109 100l36-24M103 138 62 112M101 162l44-26M100 204 54 180M101 220l42-18" />
      </g>
    </svg>
  );
}
