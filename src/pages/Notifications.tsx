import { MobileLayout } from '@/components/layout/MobileLayout';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { Bell, CheckCircle, AlertCircle, Info, Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'info' | 'task';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'task',
    title: 'New Task Request',
    message: 'Tech Solutions Inc. has requested your services for Website Development Project.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'success',
    title: 'Payment Received',
    message: 'You received ₹5,000 for Marketing Campaign Strategy project.',
    time: '1 day ago',
    read: false,
  },
  {
    id: '3',
    type: 'info',
    title: 'Profile Updated',
    message: 'Your profile changes have been saved successfully.',
    time: '2 days ago',
    read: true,
  },
  {
    id: '4',
    type: 'warning',
    title: 'Document Expiring',
    message: 'Your service certificate will expire in 30 days. Please renew.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '5',
    type: 'success',
    title: 'Task Completed',
    message: 'Great job! You completed the Marketing Campaign Strategy task.',
    time: '5 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'task',
    title: 'New Task Request',
    message: 'Fresh Start Bakery has requested your services for Logo Design & Branding.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '7',
    type: 'info',
    title: 'Task Accepted',
    message: 'You accepted the Financial Audit & Consultation task from Small Business Hub.',
    time: '4 hours ago',
    read: true,
  },
];

export default function Notifications() {
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <MobileLayout 
      bottomNav={<BottomNav />}
      showHeader
      headerContent={
        <Header 
          title="Notifications" 
          rightAction={
            unreadCount > 0 && (
              <button className="text-sm text-primary font-semibold hover:underline">
                Mark all read
              </button>
            )
          }
        />
      }
    >
      <div className="min-h-full bg-white">
        {mockNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-5">
            <div className="w-16 h-16 rounded-full bg-white border-2 border-border flex items-center justify-center mb-4 shadow-md">
              <Bell className="w-8 h-8 text-on-surface-variant" />
            </div>
            <h3 className="text-xl text-on-surface font-bold mb-2">No notifications</h3>
            <p className="text-sm text-on-surface-variant text-center max-w-xs font-medium">
              You're all caught up! New notifications will appear here.
            </p>
          </div>
        ) : (
          <div className="px-5 py-6">
            {mockNotifications.map((notification, index) => (
              <NotificationItem 
                key={notification.id} 
                notification={notification} 
                isLast={index === mockNotifications.length - 1}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </MobileLayout>
  );
}

function NotificationItem({ notification, isLast, index }: { notification: Notification; isLast: boolean; index: number }) {
  const iconConfig = {
    success: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
    warning: { icon: AlertCircle, color: 'text-warning', bg: 'bg-warning/10' },
    info: { icon: Info, color: 'text-info', bg: 'bg-info/10' },
    task: { icon: Clock, color: 'text-primary', bg: 'bg-primary/10' },
  };

  const config = iconConfig[notification.type];
  const Icon = config.icon;

  return (
    <div className={cn(
      'py-4 px-5 rounded-lg bg-white border-2 border-border shadow-md hover:shadow-lg transition-all mb-3 animate-fade-in-up',
      !notification.read && 'border-primary/30 bg-primary/5',
      isLast && 'mb-0'
    )}
    style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start gap-3">
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 border-2', 
          notification.read ? 'border-border' : 'border-primary/30',
          config.bg
        )}>
          <Icon className={cn('w-6 h-6', config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className={cn(
              'text-base text-on-surface font-semibold',
              !notification.read && 'font-bold'
            )}>
              {notification.title}
            </h3>
            {!notification.read && (
              <span className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
            )}
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-2 font-medium line-clamp-2">
            {notification.message}
          </p>
          <p className="text-xs text-on-surface-variant font-medium">{notification.time}</p>
        </div>
      </div>
    </div>
  );
}
