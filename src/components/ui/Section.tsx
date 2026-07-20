import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/helpers';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  background?: 'default' | 'gradient' | 'mesh' | 'pattern';
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

const backgroundStyles: Record<string, string> = {
  default: '',
  gradient: 'gradient-radial',
  mesh: 'gradient-mesh',
  pattern: 'grid-pattern',
};

const containerStyles: Record<string, string> = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, className, background = 'default', containerSize = 'xl', children, ...props }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn(
          'relative py-20 md:py-32 overflow-hidden',
          backgroundStyles[background],
          className
        )}
        {...props}
      >
        <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', containerStyles[containerSize])}>
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  gradient?: boolean;
}

const alignStyles: Record<string, string> = {
  left: 'text-left',
  center: 'text-center mx-auto',
  right: 'text-right ml-auto',
};

export const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, title, subtitle, align = 'center', gradient = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mb-12 md:mb-16', alignStyles[align], className)}
        {...props}
      >
        <h2
          className={cn(
            'text-3xl md:text-4xl lg:text-5xl font-bold font-poppins mb-4',
            gradient ? 'gradient-text' : 'text-white'
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-lg md:text-xl text-navy-300 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);

SectionHeader.displayName = 'SectionHeader';
