import type { IconName } from '@/types/content.types';

/** Original line icons drawn on a 24px grid. Decorative unless a label is given by the parent. */
const PATHS: Record<IconName, string> = {
  'arrow-right': 'M4 12h16M14 6l6 6-6 6',
  'arrow-left': 'M20 12H4M10 6l-6 6 6 6',
  'arrow-down': 'M12 4v16M6 14l6 6 6-6',
  'arrow-up-right': 'M7 17 17 7M9 7h8v8',
  'chevron-down': 'M6 9l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  star: 'M12 2c.8 5.6 4.4 9.2 10 10-5.600.800-9.200 4.400-10 10-.800-5.600-4.400-9.200-10-10C7.600 11.200 11.200 7.600 12 2Z',
  play: 'M8 5.500v13l11-6.500-11-6.500Z',
  pause: 'M8 6h2.500v12H8zM13.500 6H16v12h-2.500z',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2',
  lotus: 'M12 19c-3.200-2.400-4.300-5.200-3.400-8.600C10.400 11.500 11.600 13 12 15c.4-2 1.600-3.500 3.400-4.600.9 3.400-.2 6.200-3.4 8.600ZM12 15c-1.800-3.600-1.800-7 0-10 1.800 3 1.800 6.400 0 10ZM12 19c-3.800.600-7.200-.800-9-4.200 2.800-.800 5.200-.200 7 1.400M12 19c3.800.600 7.200-.800 9-4.200-2.800-.800-5.200-.200-7 1.400',
  wave: 'M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0',
  leaf: 'M20 4C10 4 5 9 5 15c0 3 2 5 5 5 7 0 10-7 10-16ZM5 20c2-5 6-8 10-10',
  people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20c.6-3.700 3.3-6 6.500-6s5.900 2.300 6.500 6M16 5a3 3 0 0 1 0 6M18 14.500c2 .900 3.200 2.800 3.500 5.500',
  spark: 'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.500 8.500l-2 5-5 2 2-5 5-2Z',
  screen: 'M3 5h18v11H3zM9 20h6M12 16v4',
  briefcase: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18',
  calendar: 'M4 6h16v14H4zM4 10h16M9 3v5M15 3v5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.500 2',
  pin: 'M12 21s7-6.300 7-12a7 7 0 1 0-14 0c0 5.700 7 12 7 12ZM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M5 4h4l2 5-2.500 1.500a12 12 0 0 0 5 5L15 13l5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2Z',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 8h16M4 16h16',
  external: 'M14 5h5v5M19 5l-8 8M17 13v6H5V7h6',
};

const FILLED: ReadonlySet<IconName> = new Set(['star', 'play', 'pause']);

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={FILLED.has(name) ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={FILLED.has(name) ? 0 : 1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
