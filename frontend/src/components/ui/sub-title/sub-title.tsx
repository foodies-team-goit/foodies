import type { ReactNode } from 'react';
import clsx from 'clsx';
import css from './sub-title.module.css';

export type SubtitleVariant = 'section' | 'hero';
export type SubtitleTone = 'default' | 'dark';

interface SubtitleProps {
  children: ReactNode;
  variant?: SubtitleVariant;
  tone?: SubtitleTone;
  className?: string;
}

export function SubTitle({
  children,
  variant = 'section',
  tone = 'default',
  className,
}: SubtitleProps) {
  return (
    <p
      className={clsx(
        css.subtitle,
        variant === 'hero' && css.hero,
        css[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
