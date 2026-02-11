import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className = '', ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`w-full font-body text-base text-text-primary placeholder:text-text-secondary focus:outline-none bg-transparent resize-none ${className}`}
        {...props}
      />
    );
  },
);
