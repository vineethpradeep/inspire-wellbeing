import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import type { IconName } from '@/types/content.types';
import { Icon } from './Icon';
import styles from './CircleButton.module.css';

type Shared = {
  icon: IconName;
  /** Accessible name; the button shows only its icon. */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'cream';
};

type Props = Shared & (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

/** The one round control: width and height come from a single token, so it cannot stretch. */
export function CircleButton({ icon, label, size = 'md', tone = 'light', className, ...rest }: Props) {
  const classes = cn(styles.circle, styles[size], styles[tone], className);
  const content = (
    <>
      <Icon name={icon} size={size === 'sm' ? 14 : size === 'lg' ? 20 : 18} />
      <span className="sr-only">{label}</span>
    </>
  );
  if (rest.href !== undefined) {
    return (
      <a {...rest} className={classes}>
        {content}
      </a>
    );
  }
  const button = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" {...button} className={classes}>
      {content}
    </button>
  );
}
