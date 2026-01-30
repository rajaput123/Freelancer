import { FreelancerStatus, STATUS_CONFIG } from '@/types/freelancer';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: FreelancerStatus;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
}

export function StatusBadge({ status, size = 'md', showDot = true }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  
  const sizeClasses = {
    sm: 'px-2.5 py-1 text-tiny',
    md: 'px-3 py-1.5 text-tiny',
    lg: 'px-4 py-2 text-small',
  };

  // Brown status colors
  const statusStyles: Record<FreelancerStatus, { bg: string; text: string; dot: string }> = {
    'PUBLISHED': { bg: 'bg-surface-variant', text: 'text-on-surface', dot: 'bg-primary' },
    'APPROVED': { bg: 'bg-surface-variant', text: 'text-on-surface', dot: 'bg-primary' },
    'UNDER_REVIEW': { bg: 'bg-surface-variant', text: 'text-on-surface-variant', dot: 'bg-on-surface-variant' },
    'SUBMITTED': { bg: 'bg-surface-variant', text: 'text-on-surface-variant', dot: 'bg-on-surface-variant' },
    'NEEDS_REVISION': { bg: 'bg-surface-variant', text: 'text-on-surface-variant', dot: 'bg-on-surface-variant' },
    'INVITED': { bg: 'bg-surface-variant', text: 'text-on-surface-variant', dot: 'bg-on-surface-variant' },
    'PROFILE_INCOMPLETE': { bg: 'bg-surface-variant', text: 'text-on-surface-variant', dot: 'bg-on-surface-variant' },
    'REJECTED': { bg: 'bg-error-container', text: 'text-on-error-container', dot: 'bg-on-error-container' },
    'SUSPENDED': { bg: 'bg-error-container', text: 'text-on-error-container', dot: 'bg-on-error-container' },
  };

  const style = statusStyles[status];

  return (
    <span className={cn(
      'status-badge rounded-full font-medium inline-flex items-center gap-1.5 shadow-sm',
      style.bg,
      style.text,
      sizeClasses[size]
    )}>
      {showDot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', style.dot)} />
      )}
      {config.label}
    </span>
  );
}
