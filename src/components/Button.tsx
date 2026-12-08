import React from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  target?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', asLink = false, href, target, className = '', ...props }, ref) => {
    const baseClass = `${styles.button} ${styles[`button--${variant}`]} ${styles[`button--${size}`]} ${className}`;

    if (asLink && href) {
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} target={target} className={baseClass}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={baseClass} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
