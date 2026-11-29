import { Children, isValidElement, type CSSProperties, type ReactNode } from 'react';
import { Reveal } from './Reveal';
import { ScrollScene } from './ScrollScene';

interface RiseGroupProps {
  children: ReactNode;
  className?: string;
  /** "rise": top 90% to 60% (card grids). "enter": top 90% to 40% (large columns). */
  mode?: 'rise' | 'enter';
  /** Delay between siblings, as a share of one card's travel (template stagger / duration). */
  stagger?: number;
}

/**
 * Template "card-move": on desktop the cards climb into place in step with scrolling;
 * on smaller screens each rises from a blur.
 */
export function RiseGroup({ children, className, mode = 'rise', stagger = 0.7 }: RiseGroupProps) {
  const items = Children.toArray(children);
  const total = 1 + stagger * Math.max(0, items.length - 1);
  return (
    <ScrollScene as="div" mode={mode}>
      <ul role="list" className={className} data-rise style={{ '--rise-total': total, '--rise-stagger': stagger } as CSSProperties}>
        {items.map((child, index) => (
          <li key={isValidElement(child) ? child.key : index} style={{ '--order': index } as CSSProperties}>
            <Reveal>{child}</Reveal>
          </li>
        ))}
      </ul>
    </ScrollScene>
  );
}
