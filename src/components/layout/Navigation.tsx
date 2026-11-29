'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { MOTION } from '@/constants/motion';
import type { Link, NavEntry } from '@/types/content.types';
import { MegaMenu } from './MegaMenu';
import { NavLinkItem } from './NavLinkItem';
import { isActive } from './navigation.utils';
import styles from './Navigation.module.css';

/**
 * Desktop menu bar. Panels open on hover or click, and close on Escape, on a click
 * elsewhere, when focus leaves, or after navigating.
 */
export function Navigation({ entries, social }: { entries: NavEntry[]; social: Link[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  /** Panel that is still on screen while it wipes closed. */
  const [leaving, setLeaving] = useState<number | null>(null);
  const [lastOpen, setLastOpen] = useState<number | null>(null);
  if (lastOpen !== open) {
    setLastOpen(open);
    // Moving between panels swaps them at once; only a full close animates.
    setLeaving(open === null ? lastOpen : null);
  }
  /** true once opened by click or keyboard, so moving the pointer away keeps it open. */
  const pinned = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const root = useRef<HTMLElement>(null);

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    pinned.current = false;
    setOpen(null);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (open === null) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      root.current?.querySelector<HTMLElement>(`[data-entry="${open}"]`)?.focus();
      close();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (leaving === null) return;
    const id = window.setTimeout(() => setLeaving(null), MOTION.menuExitMs);
    return () => window.clearTimeout(id);
  }, [leaving]);

  return (
    <nav ref={root} aria-label="Main">
      <ul role="list" className={styles.list}>
        {entries.map((entry, index) => {
          const current = isActive(pathname, entry.href);
          const panelId = `menu-${index}`;
          const expanded = open === index;
          return (
            <li
              key={entry.label}
              className={styles.item}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'mouse') return;
                window.clearTimeout(timer.current);
                if (open !== index) pinned.current = false;
                setOpen(entry.menu ? index : null);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== 'mouse' || pinned.current) return;
                timer.current = window.setTimeout(close, MOTION.menuCloseDelayMs);
              }}
              onBlur={(event) => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close();
              }}
            >
              {entry.menu ? (
                <>
                  <button
                    type="button"
                    className={styles.link}
                    data-entry={index}
                    data-current={current || undefined}
                    aria-expanded={expanded}
                    aria-controls={expanded ? panelId : undefined}
                    onClick={() => {
                      window.clearTimeout(timer.current);
                      if (expanded && pinned.current) return close();
                      pinned.current = true;
                      setOpen(index);
                    }}
                  >
                    {entry.label}
                    <Icon name="chevron-down" size={14} className={styles.chevron} />
                  </button>
                  {(expanded || leaving === index) && (
                    <div className={styles.panel} data-state={expanded ? 'open' : 'closing'} inert={!expanded}>
                      <MegaMenu id={panelId} entry={{ ...entry, menu: entry.menu }} social={social} onNavigate={close} />
                    </div>
                  )}
                </>
              ) : (
                <NavLinkItem link={entry} className={styles.link} current={current}>
                  {entry.label}
                </NavLinkItem>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
