import { Children, isValidElement, type ElementType, type ReactNode } from 'react';
import { Reveal, type RevealVariant } from './Reveal';

interface RevealGroupProps {
  children: ReactNode;
  as?: ElementType;
  itemAs?: ElementType;
  variant?: RevealVariant;
  className?: string;
  itemClassName?: string;
  role?: string;
}

/** Staggered reveal for a set of siblings such as cards. */
export function RevealGroup({
  children,
  as: Tag = 'div',
  itemAs = 'div',
  variant,
  className,
  itemClassName,
  role,
}: RevealGroupProps) {
  return (
    <Tag className={className} role={role}>
      {Children.toArray(children).map((child, index) => (
        <Reveal
          key={isValidElement(child) ? child.key : index}
          as={itemAs}
          variant={variant}
          index={index}
          className={itemClassName}
        >
          {child}
        </Reveal>
      ))}
    </Tag>
  );
}
