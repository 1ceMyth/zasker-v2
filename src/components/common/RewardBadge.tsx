/**
 * Reward Badge Component
 * Displays the reward amount with coin styling
 */

import { cn } from '@/lib/utils';
import { Coins } from 'lucide-react';

interface RewardBadgeProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function RewardBadge({ amount, size = 'md', className }: RewardBadgeProps) {
  // Size variants for the badge
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-semibold',
        'bg-gradient-reward text-white shadow-sm',
        sizeClasses[size],
        className
      )}
    >
      <Coins className={iconSizes[size]} />
      ${amount}
    </span>
  );
}
