import type { ReactNode } from 'react';
import clsx from 'clsx';
import css from './page-header.module.css';

interface PageHeaderProps {
  children: ReactNode;
  className?: string;
}

export function PageHeader({ children, className }: PageHeaderProps) {
  return <div className={clsx(css.header, className)}>{children}</div>;
}
