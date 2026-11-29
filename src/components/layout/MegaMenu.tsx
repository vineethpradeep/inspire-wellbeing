'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { BotanicalArtwork } from '@/components/artwork/BotanicalArtwork';
import { Icon } from '@/components/ui/Icon';
import type { Link, NavEntry, NavItem } from '@/types/content.types';
import { NavLinkItem } from './NavLinkItem';
import styles from './MegaMenu.module.css';

/** Nested submenu levels, rendered as headed lists. */
function Tree({ items, onNavigate }: { items: NavItem[]; onNavigate: () => void }) {
  return (
    <ul role="list" className={styles.tree}>
      {items.map((item) => (
        <li key={`${item.label}-${item.href}`}>
          <NavLinkItem link={item} className={styles.treeLink} onClick={onNavigate}>
            <span>{item.label}</span>
            <Icon name="arrow-up-right" size={13} className={styles.arrow} />
          </NavLinkItem>
          {item.children && <Tree items={item.children} onNavigate={onNavigate} />}
        </li>
      ))}
    </ul>
  );
}

/**
 * The template's full-width drop-down: primary links, the submenu of the highlighted
 * link (with further levels nested inside), and an accent feature card with a capsule
 * picture. Rows draw an accent rule and turn their arrow when pointed at.
 */
export function MegaMenu({ id, entry, social, onNavigate }: {
  id: string;
  entry: NavEntry & { menu: NonNullable<NavEntry['menu']> };
  social: Link[];
  onNavigate: () => void;
}) {
  const { menu } = entry;
  const initial = Math.max(0, menu.items.findIndex((item) => item.children));
  const [active, setActive] = useState(initial);
  const submenu = useRef<HTMLDivElement>(null);
  const current = menu.items[active] ?? menu.items[0]!;
  const submenuId = `${id}-submenu`;

  /** Opens a submenu from the keyboard and moves into it. */
  const enter = (index: number) => {
    setActive(index);
    requestAnimationFrame(() => submenu.current?.querySelector<HTMLElement>('a')?.focus());
  };

  const onSubmenuKey = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft') return;
    event.preventDefault();
    document.getElementById(`${id}-toggle-${active}`)?.focus();
  };

  return (
    <div className={styles.panel} id={id}>
      <div className={styles.primary}>
        <p className={styles.heading}>{menu.title}</p>
        <ul role="list" className={styles.list}>
          {menu.items.map((item, index) => (
            <li
              key={item.label}
              className={styles.row}
              data-active={index === active}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
            >
              <NavLinkItem link={item} className={styles.link} onClick={onNavigate}>
                {item.label}
              </NavLinkItem>
              <button
                type="button"
                id={`${id}-toggle-${index}`}
                className={styles.expand}
                aria-expanded={index === active}
                aria-controls={submenuId}
                onClick={() => enter(index)}
              >
                <Icon name="arrow-up-right" size={13} className={styles.arrow} />
                <span className="sr-only">Show submenu for {item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        {social.length > 0 && (
          <p className={styles.social}>
            Follow us:
            {social.map((link) => (
              <NavLinkItem key={link.href} link={link} className={styles.socialLink} onClick={onNavigate}>
                {link.label}
              </NavLinkItem>
            ))}
          </p>
        )}
      </div>

      <div ref={submenu} id={submenuId} className={styles.secondary} role="group" aria-label={current.label} onKeyDown={onSubmenuKey}>
        <p className={styles.heading}>{current.label}</p>
        <div key={current.label} className={styles.swap}>
          {current.description && <p className={styles.description}>{current.description}</p>}
          <Tree
            items={current.children ?? [{ label: `Open ${current.label.toLowerCase()}`, href: current.href, external: current.external }]}
            onNavigate={onNavigate}
          />
        </div>
      </div>

      <NavLinkItem link={menu.feature} className={styles.feature} onClick={onNavigate}>
        <BotanicalArtwork className={styles.featureArt} />
        <Icon name="lotus" size={44} />
        <span className={styles.featureTitle}>{menu.feature.title}</span>
        <span className={styles.featureMedia}>
          <Image src={menu.feature.media.src} alt="" fill sizes="25vw" unoptimized={menu.feature.media.src.endsWith('.svg')} />
        </span>
        <span className={styles.featureMeta}>{menu.feature.meta.join('  //  ')}</span>
      </NavLinkItem>
    </div>
  );
}
