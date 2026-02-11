import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  underline?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ underline = true, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`font-body text-base text-text-primary placeholder:text-text-secondary focus:outline-none bg-transparent ${underline ? 'border-b border-border pb-2 focus:border-accent' : ''} ${className}`}
        {...props}
      />
    );
  },
);
