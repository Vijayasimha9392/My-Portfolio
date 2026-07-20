import { type ChangeEvent, forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/helpers';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-navy-200 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-xl',
              'text-white placeholder-navy-400',
              'focus:outline-none focus:border-accent-500/50 focus:ring-2 focus:ring-accent-500/20',
              'transition-all duration-300',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              leftIcon && 'pl-12',
              rightIcon && 'pr-12',
              error && 'border-error-500/50 focus:border-error-500/50 focus:ring-error-500/20',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p className="text-sm text-error-400 mt-1">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-navy-400 mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  resize?: 'none' | 'vertical' | 'horizontal';
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, resize = 'vertical', ...props }, ref) => {
    const resizeStyles: Record<string, string> = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
    };

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-navy-200 mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-xl',
            'text-white placeholder-navy-400',
            'focus:outline-none focus:border-accent-500/50 focus:ring-2 focus:ring-accent-500/20',
            'transition-all duration-300',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            resizeStyles[resize],
            error && 'border-error-500/50 focus:border-error-500/50 focus:ring-error-500/20',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-error-400 mt-1">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-navy-400 mt-1">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
