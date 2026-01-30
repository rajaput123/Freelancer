import { Home, ClipboardList, User, Bell, Calendar } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Home' },
  { to: '/tasks', icon: ClipboardList, label: 'Tasks' },
  { to: '/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/notifications', icon: Bell, label: 'Alerts' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <div className="flex items-center justify-around h-16 px-2 bg-white border-t-2 border-border shadow-lg">
      {navItems.map(({ to, icon: Icon, label }) => {
        const isActive = location.pathname === to;
        
        return (
          <NavLink
            key={to}
            to={to}
            className={cn(
              'relative flex flex-col items-center justify-center gap-1 flex-1 h-full min-w-0',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
              'transition-colors duration-200',
              isActive 
                ? 'text-primary' 
                : 'text-on-surface-variant'
            )}
          >
            {/* Active Underline */}
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary rounded-full" />
            )}
            <Icon className={cn(
              'w-6 h-6 transition-all',
              isActive ? 'text-primary' : 'text-on-surface-variant'
            )} />
            <span className={cn(
              'text-sm font-semibold transition-colors',
              isActive ? 'text-primary' : 'text-on-surface-variant'
            )}>
              {label}
            </span>
          </NavLink>
        );
      })}
    </div>
  );
}
