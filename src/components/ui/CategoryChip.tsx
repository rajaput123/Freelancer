import { cn } from '@/lib/utils';

interface CategoryChipProps {
  label: string;
  count?: number;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryChip({
  label,
  count,
  active = false,
  onClick,
  className,
}: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-1.5 rounded-full text-tiny font-medium whitespace-nowrap transition-all',
        'flex items-center gap-1.5',
        active
          ? 'bg-primary text-primary-foreground shadow-md'
          : 'bg-surface-variant text-on-surface-variant shadow-sm hover:shadow-md',
        className
      )}
    >
      {label}
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            'px-1.5 py-0.5 rounded-full text-tiny font-semibold',
            active
              ? 'bg-primary-foreground/20 text-primary-foreground'
              : 'bg-on-surface-variant/20 text-on-surface-variant'
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
