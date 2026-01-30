import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  id: string;
  name: string;
  icon: string;
  category?: string;
  description?: string;
  price?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  featured?: boolean;
}

export function ServiceCard({
  id,
  name,
  icon,
  category,
  description,
  price,
  onClick,
  href,
  className,
  featured = false,
}: ServiceCardProps) {
  const content = (
    <div
      className={cn(
        'rounded-lg bg-surface shadow-md hover:shadow-lg transition-all p-4',
        featured && 'border-2 border-primary',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="text-3xl flex-shrink-0">{icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-medium text-on-surface font-semibold mb-1">{name}</h3>
          {category && (
            <p className="text-tiny text-on-surface-variant mb-2">{category}</p>
          )}
          {description && (
            <p className="text-small text-on-surface-variant line-clamp-2">{description}</p>
          )}
          {price && (
            <p className="text-medium text-primary font-semibold mt-2">{price}</p>
          )}
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link to={href} className="block">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="w-full text-left">
        {content}
      </button>
    );
  }

  return content;
}
