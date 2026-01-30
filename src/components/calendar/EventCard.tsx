import { Task } from '@/types/freelancer';
import { Calendar, Clock, IndianRupee, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface EventCardProps {
  task: Task;
  isAvailability?: boolean;
  date?: string;
}

export function EventCard({ task, isAvailability = false, date }: EventCardProps) {
  if (isAvailability) {
    return (
      <div className="rounded-lg bg-surface-variant p-3 border border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <span className="text-small text-on-surface-variant">Available</span>
        </div>
      </div>
    );
  }

  const statusColors = {
    pending: 'bg-warning/20 text-warning',
    accepted: 'bg-info/20 text-info',
    in_progress: 'bg-primary/20 text-primary',
    completed: 'bg-success/20 text-success',
    cancelled: 'bg-error/20 text-error',
  };

  return (
    <Link
      to={`/tasks/${task.id}`}
      className="block rounded-lg bg-surface shadow-sm hover:shadow-md transition-all p-3 mb-2"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-medium text-on-surface font-semibold flex-1 line-clamp-1">
          {task.title}
        </h4>
        <span
          className={cn(
            'px-2 py-0.5 rounded-full text-tiny font-medium',
            statusColors[task.status]
          )}
        >
          {task.status.replace('_', ' ')}
        </span>
      </div>
      
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-small text-on-surface-variant">
          <Clock className="w-3.5 h-3.5" />
          <span>{task.time}</span>
        </div>
        <div className="flex items-center gap-2 text-small text-on-surface-variant">
          <MapPin className="w-3.5 h-3.5" />
          <span className="line-clamp-1">{task.clientLocation}</span>
        </div>
        <div className="flex items-center gap-2 text-small text-primary font-semibold">
          <IndianRupee className="w-3.5 h-3.5" />
          <span>{task.amount.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </Link>
  );
}
