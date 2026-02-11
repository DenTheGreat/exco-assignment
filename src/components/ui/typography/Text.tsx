import type { ReactNode } from 'react';

interface TextProps {
  children: ReactNode;
  className?: string;
}

export function H1({ children, className = '' }: TextProps) {
  return (
    <h1 className={`font-title text-[20px] font-bold text-text-primary ${className}`}>
      {children}
    </h1>
  );
}

export function IndexNumber({ children, className = '' }: TextProps) {
  return (
    <span className={`font-body text-[24px] font-bold text-accent ${className}`}>
      {children}
    </span>
  );
}

export function Body({ children, className = '' }: TextProps) {
  return (
    <span className={`font-body text-base font-normal text-text-primary ${className}`}>
      {children}
    </span>
  );
}

export function Label({ children, className = '' }: TextProps) {
  return (
    <span className={`font-body text-base font-normal text-text-secondary ${className}`}>
      {children}
    </span>
  );
}
