import { useApp } from '@/contexts/AppContext';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { BottomNav } from '@/components/layout/BottomNav';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { STATUS_CONFIG, Task, SERVICE_CATEGORIES } from '@/types/freelancer';
import { 
  Bell, 
  Calendar, 
  Clock, 
  IndianRupee,
  ChevronRight,
  TrendingUp,
  Star,
  Search,
  Filter,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const { profile, tasks } = useApp();

  if (!profile) return null;

  const statusConfig = STATUS_CONFIG[profile.status];
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const activeTasks = tasks.filter(t => t.status === 'in_progress' || t.status === 'accepted');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const totalEarnings = completedTasks.reduce((sum, t) => sum + t.amount, 0);
  const thisMonthEarnings = completedTasks
    .filter(t => {
      const taskDate = new Date(t.date);
      const now = new Date();
      return taskDate.getMonth() === now.getMonth() && taskDate.getFullYear() === now.getFullYear();
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <MobileLayout bottomNav={<BottomNav />}>
      <div className="min-h-full bg-white">
        {/* Hero Section - Large Welcome */}
        <div className="px-5 pt-8 pb-8 bg-gradient-to-b from-primary/5 to-white animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <p className="text-sm text-on-surface-variant mb-1 font-medium">
                {getGreeting()}
              </p>
              <h1 className="text-3xl text-on-surface font-bold mb-2">
                {profile.fullName.split(' ')[0]}
              </h1>
              <p className="text-sm text-on-surface-variant font-medium">
                {statusConfig.description}
              </p>
            </div>
            <Link 
              to="/notifications"
              className="relative w-14 h-14 rounded-full bg-white border-2 border-border shadow-md hover:shadow-lg flex items-center justify-center flex-shrink-0 ml-3 transition-all"
            >
              <Bell className="w-6 h-6 text-on-surface" />
              {pendingTasks.length > 0 && (
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold">
                  {pendingTasks.length}
                </span>
              )}
            </Link>
          </div>

          {/* Earnings - Large Display */}
          <div className="mb-6">
            <div className="flex items-baseline gap-2 mb-2">
              <IndianRupee className="w-8 h-8 text-primary" />
              <span className="text-4xl text-on-surface font-bold">
                {totalEarnings.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-base text-on-surface-variant font-semibold">
                ₹{thisMonthEarnings.toLocaleString('en-IN')} earned this month
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/tasks"
              className="flex-1 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all font-semibold"
            >
              <Search className="w-5 h-5" />
              Browse Tasks
            </Link>
            <Link
              to="/calendar"
              className="flex-1 h-12 rounded-lg bg-white border-2 border-border flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all font-semibold text-on-surface"
            >
              <Calendar className="w-5 h-5" />
              Calendar
            </Link>
          </div>
        </div>

        {/* Stats Bar - Simple Numbers */}
        <div className="px-5 py-5 border-b-2 border-border bg-white">
          <div className="flex items-center justify-around">
            <div className="text-center">
              <p className="text-3xl text-on-surface font-bold">{pendingTasks.length}</p>
              <p className="text-xs text-on-surface-variant mt-1 font-semibold">PENDING</p>
            </div>
            <div className="w-px h-10 bg-border"></div>
            <div className="text-center">
              <p className="text-3xl text-on-surface font-bold">{activeTasks.length}</p>
              <p className="text-xs text-on-surface-variant mt-1 font-semibold">ACTIVE</p>
            </div>
            <div className="w-px h-10 bg-border"></div>
            <div className="text-center">
              <p className="text-3xl text-on-surface font-bold">{completedTasks.length}</p>
              <p className="text-xs text-on-surface-variant mt-1 font-semibold">DONE</p>
            </div>
          </div>
        </div>

        {/* Service Categories - Horizontal Scroll */}
        <div className="px-5 py-6 border-b-2 border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-on-surface font-bold">Services</h2>
            <Link 
              to="/tasks" 
              className="text-sm text-primary font-semibold hover:underline"
            >
              All →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {Object.entries(SERVICE_CATEGORIES).map(([catKey, category]) => (
              <Link
                key={catKey}
                to={`/tasks?category=${catKey}`}
                className="flex flex-col items-center gap-2 min-w-[80px] py-3 px-4 rounded-lg bg-white border-2 border-border hover:border-primary hover:shadow-md transition-all group"
              >
                <span className="text-3xl">{category.services[0]?.icon}</span>
                <span className="text-xs text-on-surface font-semibold text-center group-hover:text-primary">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* New Requests - List View */}
        {pendingTasks.length > 0 && (
          <div className="px-5 py-6 border-b-2 border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl text-on-surface font-bold">New Requests</h2>
                <p className="text-xs text-on-surface-variant mt-1 font-medium">
                  {pendingTasks.length} new task{pendingTasks.length !== 1 ? 's' : ''} available
                </p>
              </div>
              <Link 
                to="/tasks" 
                className="text-sm text-primary font-semibold hover:underline"
              >
                See all
              </Link>
            </div>
            <div className="space-y-0">
              {pendingTasks.slice(0, 3).map((task, index) => (
                <TaskRow key={task.id} task={task} isLast={index === pendingTasks.slice(0, 3).length - 1} />
              ))}
            </div>
          </div>
        )}

        {/* Active Tasks - Timeline Style */}
        {activeTasks.length > 0 && (
          <div className="px-5 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl text-on-surface font-bold">Active Now</h2>
                <p className="text-xs text-on-surface-variant mt-1 font-medium">
                  Tasks you're working on
                </p>
              </div>
              <Link 
                to="/tasks" 
                className="text-sm text-primary font-semibold hover:underline"
              >
                See all
              </Link>
            </div>
            <div className="space-y-3">
              {activeTasks.slice(0, 3).map((task) => (
                <ActiveTaskItem key={task.id} task={task} />
              ))}
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}

function TaskRow({ task, isLast }: { task: Task; isLast: boolean }) {
  return (
    <Link 
      to={`/tasks/${task.id}`}
      className={cn(
        "block py-4 border-b-2 border-border last:border-0 transition-colors hover:bg-surface-variant/30",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0 pr-3">
          <h3 className="text-base text-on-surface font-semibold mb-1 line-clamp-1">
            {task.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-on-surface-variant">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {task.clientLocation}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(task.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-base text-primary font-bold">
            ₹{task.amount.toLocaleString('en-IN')}
          </span>
          <ChevronRight className="w-5 h-5 text-on-surface-variant" />
        </div>
      </div>
    </Link>
  );
}

function ActiveTaskItem({ task }: { task: Task }) {
  return (
    <Link 
      to={`/tasks/${task.id}`}
      className="block py-4 px-5 rounded-lg bg-white border-2 border-primary/20 hover:border-primary/40 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base text-on-surface font-semibold mb-2">
            {task.title}
          </h3>
          <p className="text-sm text-on-surface-variant font-medium mb-2">{task.clientName}</p>
          <div className="flex items-center gap-4 text-xs text-on-surface-variant">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {task.time}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(task.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-base text-primary font-bold block mb-1">
            ₹{task.amount.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-on-surface-variant font-medium capitalize">
            {task.status.replace('_', ' ')}
          </span>
        </div>
      </div>
      <div className="h-2 bg-surface-variant rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary rounded-full transition-all"
          style={{ width: '60%' }}
        />
      </div>
    </Link>
  );
}
