import React from 'react';
import { Link } from 'react-router-dom';

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

const baseClasses =
  'group inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm leading-snug text-center max-w-full sm:whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBD40B] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed min-h-[44px] px-4 sm:px-6 py-2.5 sm:py-3 active:scale-[0.98]';

export function PrimaryButton({
  children,
  className = '',
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  ariaLabel,
}: BaseButtonProps) {
  const styles = `${baseClasses} bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] shadow-sm hover:shadow-md ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={styles}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = '',
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  ariaLabel,
}: BaseButtonProps) {
  const styles = `${baseClasses} bg-[#217B3F] hover:bg-[#175E2E] text-white shadow-sm hover:shadow-md ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={styles}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  className = '',
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  ariaLabel,
}: BaseButtonProps) {
  const styles = `${baseClasses} border border-[#164059]/20 dark:border-slate-600 bg-white dark:bg-[#263244] hover:border-[#217B3F] hover:bg-[#EAF5EE]/60 dark:hover:bg-slate-700 text-[#164059] dark:text-[#F9FAFB] ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={styles}
    >
      {children}
    </button>
  );
}
