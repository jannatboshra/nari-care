import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'soft' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-150 select-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[36px] rounded-xl gap-1.5',
    md: 'text-sm px-4.5 py-2.5 min-h-[44px] rounded-2xl gap-2 font-semibold',
    lg: 'text-base px-6 py-3 min-h-[48px] rounded-2xl gap-2.5 font-bold shadow-xs',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 hover:from-pink-500 hover:to-rose-500 text-white shadow-xs hover:shadow-md hover:shadow-pink-300/30 active:scale-95',
    secondary:
      'bg-purple-100/90 hover:bg-purple-200/90 text-purple-900 border border-purple-200/70 shadow-2xs active:scale-95',
    outline:
      'border border-pink-200/70 bg-white/90 hover:bg-white text-slate-700 hover:border-pink-300 shadow-2xs active:scale-95',
    ghost:
      'text-slate-600 hover:text-rose-700 hover:bg-pink-50/60 active:scale-95',
    soft:
      'bg-pink-50 hover:bg-pink-100/80 text-rose-700 border border-pink-200/60 shadow-2xs active:scale-95',
    danger:
      'bg-red-500 hover:bg-red-600 text-white shadow-xs active:scale-95',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
