import { type HTMLAttributes, forwardRef } from 'react';
import { cn, getTechColor } from '../../utils/helpers';

interface TechBadgeProps extends HTMLAttributes<HTMLDivElement> {
  tech: string;
  icon?: React.ReactNode;
  showDot?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles: Record<string, string> = {
  sm: 'px-2 py-1 text-xs gap-1.5',
  md: 'px-3 py-1.5 text-sm gap-2',
  lg: 'px-4 py-2 text-base gap-2.5',
};

export const TechBadge = forwardRef<HTMLDivElement, TechBadgeProps>(
  ({ className, tech, icon, showDot = false, size = 'md', ...props }, ref) => {
    const color = getTechColor(tech);

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-lg border border-white/10 bg-white/5 text-navy-200',
          'hover:border-accent-500/30 hover:text-white transition-all duration-300',
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {showDot && (
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: color }}
          />
        )}
        {icon}
        <span>{tech}</span>
      </div>
    );
  }
);

TechBadge.displayName = 'TechBadge';
