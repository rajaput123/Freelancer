import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { Task, TaskStatus } from '@/types/freelancer';
import { 
  Calendar, 
  Clock, 
  IndianRupee, 
  MapPin,
  Search,
  ChevronRight,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type FilterType = 'all' | TaskStatus;

export default function Tasks() {
  const { tasks } = useApp();
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = tasks.filter(t => {
    const statusMatch = filter === 'all' || t.status === filter;
    const searchMatch = searchQuery === '' || 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  const statusFilters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: tasks.length },
    { value: 'pending', label: 'Pending', count: tasks.filter(t => t.status === 'pending').length },
    { value: 'accepted', label: 'Accepted', count: tasks.filter(t => t.status === 'accepted').length },
    { value: 'in_progress', label: 'Active', count: tasks.filter(t => t.status === 'in_progress').length },
    { value: 'completed', label: 'Done', count: tasks.filter(t => t.status === 'completed').length },
  ];

  return (
    <MobileLayout 
      bottomNav={<BottomNav />}
      showHeader
      headerContent={<Header title="My Tasks" />}
    >
      <div className="min-h-full bg-white">
        {/* Search Bar - Reduced top padding */}
        <div className="px-5 pt-3 pb-3 border-b-2 border-border bg-white sticky top-14 z-20">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
              <Search className="w-5 h-5 text-on-surface-variant" />
            </div>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-10 bg-white border-2 border-border rounded-lg text-base focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface font-medium placeholder:text-on-surface-variant/60"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Status Filter Bar - Fixed z-index and positioning */}
        <div className="sticky top-[70px] z-10 bg-white border-b-2 border-border px-5 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1">
            {statusFilters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap min-w-fit',
                  filter === f.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-white border-2 border-border text-on-surface hover:border-primary/50'
                )}
              >
                {f.label} <span className="opacity-90">({f.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Task List - Proper Spacing & Alignment */}
        <div className="px-5 py-4">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-border flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-on-surface-variant" />
              </div>
              <h3 className="text-xl text-on-surface font-bold mb-2">No tasks found</h3>
              <p className="text-sm text-on-surface-variant text-center max-w-xs font-medium leading-relaxed">
                {searchQuery 
                  ? `No tasks match "${searchQuery}"`
                  : filter === 'all' 
                    ? "You don't have any tasks yet."
                    : `No ${filter.replace('_', ' ')} tasks.`}
              </p>
            </div>
          ) : (
            <div className="space-y-0">
              {filteredTasks.map((task, index) => (
                <TaskRow key={task.id} task={task} isLast={index === filteredTasks.length - 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}

function TaskRow({ task, isLast }: { task: Task; isLast: boolean }) {
  const statusConfig: Record<Task['status'], { bg: string; text: string }> = {
    pending: { bg: 'bg-primary/10', text: 'text-primary' },
    accepted: { bg: 'bg-surface-variant', text: 'text-on-surface' },
    in_progress: { bg: 'bg-primary/10', text: 'text-primary' },
    completed: { bg: 'bg-surface-variant', text: 'text-on-surface-variant' },
    cancelled: { bg: 'bg-surface-variant', text: 'text-on-surface-variant' },
  };

  const status = statusConfig[task.status];

  return (
    <Link 
      to={`/tasks/${task.id}`}
      className={cn(
        "block py-5 transition-colors hover:bg-surface-variant/30",
        !isLast && "border-b-2 border-border"
      )}
    >
      <div className="flex items-start gap-4">
        {/* Main Content - Left Side */}
        <div className="flex-1 min-w-0">
          {/* Title & Status - Top Row */}
          <div className="flex items-start gap-2 mb-2">
            <h3 className="text-base text-on-surface font-semibold leading-tight line-clamp-2 flex-1">
              {task.title}
            </h3>
            <span className={cn(
              'text-xs font-semibold capitalize px-2.5 py-1 rounded-full flex-shrink-0',
              status.bg,
              status.text
            )}>
              {task.status.replace('_', ' ')}
            </span>
          </div>

          {/* Client Name - Secondary Info */}
          <p className="text-sm text-on-surface-variant font-medium mb-3 leading-relaxed">
            {task.clientName}
          </p>

          {/* Meta Info - Icons & Text Aligned */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-medium">{task.clientLocation}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-medium">
                {new Date(task.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-medium">{task.time}</span>
            </span>
          </div>
        </div>

        {/* Price & Arrow - Right Side, Aligned */}
        <div className="flex flex-col items-end justify-start gap-2 flex-shrink-0 pt-0.5">
          <span className="flex items-center gap-0.5 text-lg text-primary font-bold leading-none">
            <IndianRupee className="w-5 h-5" />
            {task.amount.toLocaleString('en-IN')}
          </span>
          <ChevronRight className="w-5 h-5 text-on-surface-variant mt-1" />
        </div>
      </div>
    </Link>
  );
}
