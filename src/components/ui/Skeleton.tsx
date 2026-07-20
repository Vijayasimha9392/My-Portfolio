import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/helpers';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'shimmer' | 'none';
}

const variantStyles: Record<string, string> = {
  text: 'rounded',
  circular: 'rounded-full',
  rectangular: 'rounded-xl',
};

const animationStyles: Record<string, string> = {
  pulse: 'animate-pulse',
  shimmer: 'bg-gradient-to-r from-navy-800 via-navy-700 to-navy-800 bg-200% animate-shimmer',
  none: '',
};

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'text', width, height, animation = 'shimmer', style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-navy-700',
          variantStyles[variant],
          animationStyles[animation],
          className
        )}
        style={{
          width: width,
          height: height,
          ...style,
        }}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export function SkeletonCard() {
  return (
    <div className="bg-navy-800/50 rounded-2xl border border-white/5 overflow-hidden">
      <Skeleton variant="rectangular" height={200} className="w-full" />
      <div className="p-6 space-y-4">
        <Skeleton height={24} width="60%" />
        <Skeleton height={16} width="80%" />
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="90%" />
        <div className="flex gap-2 pt-2">
          <Skeleton height={24} width={60} variant="circular" />
          <Skeleton height={24} width={60} variant="circular" />
          <Skeleton height={24} width={60} variant="circular" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={16}
          width={i === lines - 1 ? '60%' : '100%'}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar({ size = 48 }: { size?: number }) {
  return (
    <Skeleton
      variant="circular"
      width={size}
      height={size}
    />
  );
}
