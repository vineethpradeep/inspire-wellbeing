import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Link as NavLink } from '@/types/content.types';

/** One menu destination, internal or external, with consistent safety attributes. */
export function NavLinkItem({ link, className, children, onClick, current }: {
  link: Pick<NavLink, 'href' | 'external'>;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  current?: boolean;
}) {
  if (link.external) {
    return (
      <a className={className} href={link.href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link className={className} href={link.href} onClick={onClick} aria-current={current ? 'page' : undefined}>
      {children}
    </Link>
  );
}
