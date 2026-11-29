'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Logo } from '@/components/common/Logo';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { MenuIcon } from '@/components/ui/MenuIcon';
import { MOTION } from '@/constants/motion';
import type { Link, NavEntry, NavItem } from '@/types/content.types';
import { cn } from '@/utils/cn';
import { NavLinkItem } from './NavLinkItem';
import { isActive } from './navigation.utils';
import styles from './MobileNavigation.module.css';

/** A link with an optional disclosure button for the level below it. Recursive. */
function Branch({ item, items, pathname, depth, onNavigate }: {
  item: NavItem;
  items?: NavItem[];
  pathname: string;
  depth: number;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <li className={styles.branch}>
      <div className={styles.row}>
        <NavLinkItem
          link={item}
          className={styles.link}
          onClick={onNavigate}
          current={!item.external && !item.href.includes('#') && !item.href.includes('?') && isActive(pathname, item.href)}
        >
          {item.label}
          {depth > 0 && !items && <Icon name="arrow-up-right" size={20} className={styles.arrow} />}
        </NavLinkItem>
        {items && (
          <button type="button" className={styles.expand} aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>
            <Icon name="chevron-down" size={18} className={styles.chevron} />
            <span className="sr-only">Submenu for {item.label}</span>
          </button>
        )}
      </div>
      {items && (
        <ul id={id} role="list" className={styles.sub} hidden={!open}>
          {items.map((child) => (
            <Branch key={`${child.label}-${child.href}`} item={child} items={child.children} pathname={pathname} depth={depth + 1} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Template phone menu: a white sheet drops from the bar, the glyph turns into a cross,
 * rows are divided by dashed rules and submenus open in place.
 */
export function MobileNavigation({ name, entries, cta, social }: { name: string; entries: NavEntry[]; cta: Link; social: Link[] }) {
  const [state, setState] = useState<'closed' | 'open' | 'closing'>('closed');
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const open = state !== 'closed';
  const close = useCallback(() => setState('closed'), []);
  const dismiss = useCallback(() => setState((value) => (value === 'open' ? 'closing' : value)), []);

  useEffect(() => {
    if (state !== 'closing') return;
    const id = window.setTimeout(close, MOTION.menuExitMs);
    return () => window.clearTimeout(id);
  }, [state, close]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      // Start on the menu itself, so opening it does not ring the logo. Tab reaches the links.
      element.focus();
    }
    if (!open && element.open) element.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  // Close if the window grows into the desktop layout.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1200px)');
    const onChange = () => query.matches && close();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [close]);

  return (
    <div className={styles.root}>
      <button type="button" className={styles.toggle} aria-expanded={open} aria-haspopup="dialog" onClick={() => setState('open')}>
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        ref={dialog}
        className={cn(styles.dialog, state === 'closing' && styles.closing)}
        aria-label="Menu"
        tabIndex={-1}
        onClose={close}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        // A press below the sheet lands on the dialog itself and closes it.
        onClick={(event) => event.target === event.currentTarget && dismiss()}
      >
        <div className={styles.top}>
          <span onClickCapture={close}>
            <Logo name={name} />
          </span>
          <button type="button" className={styles.toggle} onClick={dismiss}>
            {open && <MenuIcon open closing={state === 'closing'} />}
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <div className={styles.sheet}>
          <nav aria-label="Mobile">
            <ul role="list">
              {entries.map((entry) => (
                <Branch key={entry.label} item={entry} items={entry.menu?.items} pathname={pathname} depth={0} onNavigate={close} />
              ))}
            </ul>
          </nav>
          <div className={styles.bottom}>
            {social.length > 0 && (
              <p className={styles.social}>
                Follow us:
                {social.map((link) => (
                  <NavLinkItem key={link.href} link={link} className={styles.socialLink}>
                    {link.label}
                  </NavLinkItem>
                ))}
              </p>
            )}
            <Button href={cta.href} onClick={close} block>
              {cta.label}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
