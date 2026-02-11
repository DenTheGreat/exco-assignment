import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'text';
}

const variants = {
  primary: 'px-6 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity',
  text: 'text-accent hover:opacity-70 transition-opacity',
};

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
