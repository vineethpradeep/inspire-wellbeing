import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'fill' | 'outline' | 'light';

interface CommonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  block?: boolean;
  className?: string;
}

type LinkProps = CommonProps & { href: string; external?: boolean; onClick?: () => void };
type NativeProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { href?: undefined; loading?: boolean };

export type ButtonProps = LinkProps | NativeProps;

/** Template hover: a dark sheet wipes across while the star moves from the end to the start. */
function Label({ children }: { children: ReactNode }) {
  return (
    <>
      <span className={styles.overlay} aria-hidden="true" />
      <span className={styles.content}>
        <Icon name="star" size={12} className={styles.iconStart} />
        <span className={styles.label}>{children}</span>
        <Icon name="star" size={12} className={styles.iconEnd} />
      </span>
    </>
  );
}

export function Button({ children, variant = 'fill', block, className, ...props }: ButtonProps) {
  const classes = cn(styles.button, styles[variant], block && styles.block, className);

  if (props.href !== undefined) {
    const { href, external, onClick } = props;
    if (external) {
      return (
        <a className={classes} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
          <Label>{children}</Label>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }
    return (
      <Link className={classes} href={href} onClick={onClick}>
        <Label>{children}</Label>
      </Link>
    );
  }

  const { loading, disabled, type = 'button', ...rest } = props;
  delete rest.href;
  return (
    <button {...rest} className={classes} type={type} disabled={disabled || loading} aria-busy={loading || undefined}>
      <Label>{loading ? 'Please wait…' : children}</Label>
    </button>
  );
}
