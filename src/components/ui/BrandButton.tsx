'use client';

import type { ReactNode } from 'react';
import { Button } from '@astryxdesign/core/Button';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive';

type Props = {
  children?: ReactNode;
  /** Accessible label. Falls back to `children` when that is a string. */
  label?: string;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  target?: string;
  rel?: string;
  icon?: ReactNode;
  endContent?: ReactNode;
  isLoading?: boolean;
  isDisabled?: boolean;
  isIconOnly?: boolean;
  elevation?: 'none' | 'low' | 'med' | 'high';
  width?: string | number;
};

/**
 * Brand button — thin wrapper over Astryx `Button`.
 * Centralises our defaults and derives the required accessible `label`
 * from string children so call sites stay terse.
 */
export default function BrandButton({
  children,
  label,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  target,
  rel,
  icon,
  endContent,
  isLoading,
  isDisabled,
  isIconOnly,
  elevation,
  width,
}: Props) {
  const resolvedLabel = label ?? (typeof children === 'string' ? children : '');
  const extraRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;

  return (
    <Button
      label={resolvedLabel}
      variant={variant}
      size={size}
      type={type}
      className={className}
      href={href}
      target={target}
      rel={extraRel}
      onClick={onClick}
      icon={icon}
      endContent={endContent}
      isLoading={isLoading}
      isDisabled={isDisabled}
      isIconOnly={isIconOnly}
      elevation={elevation}
      width={width as never}
    >
      {children}
    </Button>
  );
}
