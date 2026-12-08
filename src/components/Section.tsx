import React from 'react';
import styles from './Section.module.scss';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export function Section({ id, children, variant = 'light', className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[`section--${variant}`]} ${className}`}
    >
      {children}
    </section>
  );
}
