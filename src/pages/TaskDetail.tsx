import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Clock, 
  IndianRupee, 
  MapPin,
  Phone,
  User,
  FileText,
  CheckCircle,
  XCircle,
  MessageCircle,
  Building2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks } = useApp();

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <MobileLayout>
        <div className="flex flex-col items-center justify-center h-screen px-4">
          <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-on-surface-variant" />
          </div>
          <h3 className="text-large text-on-surface font-semibold mb-2">Task not found</h3>
          <p className="text-medium text-on-surface-variant text-center">The task you're looking for doesn't exist.</p>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout
      showHeader
      headerContent={<Header title="Task Details" showBack />}
    >
      <div className="min-h-full bg-background pb-24">
        {/* Status & Payment */}
        <div className="px-4 pt-6 pb-4 animate-fade-in">
          <div className="rounded-lg bg-surface shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-tiny text-on-surface-variant mb-1">Status</p>
                <p className="text-medium text-on-surface font-medium capitalize">{task.status.replace('_', ' ')}</p>
              </div>
              <div className="text-right">
                <p className="text-tiny text-on-surface-variant mb-1">Payment</p>
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="w-5 h-5 text-on-surface" />
                  <span className="text-large text-on-surface font-semibold">{task.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Title & Service */}
        <div className="px-4 pb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="rounded-lg bg-surface shadow-md p-4">
            <h1 className="text-large text-on-surface font-semibold mb-3">{task.title}</h1>
            <span className="inline-block px-3 py-1.5 rounded-full bg-surface-variant text-small text-on-surface-variant">
              {task.serviceType}
            </span>
          </div>
        </div>

        {/* Client & Contact */}
        <div className="px-4 pb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="rounded-lg bg-surface shadow-md p-4">
            <div className="flex items-start gap-3 mb-4">
              <Building2 className="w-5 h-5 text-on-surface mt-0.5" />
              <div className="flex-1">
                <p className="text-medium text-on-surface font-medium mb-1">{task.clientName}</p>
                <p className="text-small text-on-surface-variant flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {task.clientLocation}
                </p>
              </div>
            </div>
            {task.contactPerson && (
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <User className="w-5 h-5 text-on-surface" />
                <div className="flex-1">
                  <p className="text-medium text-on-surface font-medium">{task.contactPerson}</p>
                  <p className="text-small text-on-surface-variant">{task.contactPhone}</p>
                </div>
                <a 
                  href={`tel:${task.contactPhone}`}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:shadow-lg transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Schedule */}
        <div className="px-4 pb-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="rounded-lg bg-surface shadow-md p-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-on-surface" />
                <div>
                  <p className="text-tiny text-on-surface-variant">Date</p>
                  <p className="text-medium text-on-surface font-medium">
                    {new Date(task.date).toLocaleDateString('en-IN', { 
                      weekday: 'short',
                      day: 'numeric', 
                      month: 'short' 
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-on-surface" />
                <div>
                  <p className="text-tiny text-on-surface-variant">Time</p>
                  <p className="text-medium text-on-surface font-medium">{task.time}</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-tiny text-on-surface-variant mb-1">Duration</p>
              <p className="text-medium text-on-surface">{task.duration}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 pb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="rounded-lg bg-surface shadow-md p-4">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-on-surface" />
              <h3 className="text-medium text-on-surface font-semibold">Description</h3>
            </div>
            <p className="text-medium text-on-surface-variant leading-relaxed">
              {task.description}
            </p>
          </div>
        </div>

        {/* Special Instructions */}
        {task.specialInstructions && (
          <div className="px-4 pb-6 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="rounded-lg bg-surface shadow-md p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-on-surface" />
                <h3 className="text-medium text-on-surface font-semibold">Special Instructions</h3>
              </div>
              <p className="text-medium text-on-surface-variant leading-relaxed">
                {task.specialInstructions}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons - Fixed Bottom */}
        {task.status === 'pending' && (
          <div className="fixed bottom-0 left-0 right-0 w-full bg-background border-t border-border p-4 z-50 shadow-lg">
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 h-12"
                onClick={() => navigate('/tasks')}
              >
                <XCircle className="w-5 h-5" />
                Decline
              </Button>
              <Button 
                className="flex-1 h-12"
              >
                <CheckCircle className="w-5 h-5" />
                Accept
              </Button>
            </div>
          </div>
        )}

        {(task.status === 'accepted' || task.status === 'in_progress') && (
          <div className="fixed bottom-0 left-0 right-0 w-full bg-background border-t border-border p-4 z-50 shadow-lg">
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                size="icon"
                className="h-12 w-12"
              >
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button 
                className="flex-1 h-12"
              >
                <CheckCircle className="w-5 h-5" />
                {task.status === 'accepted' ? 'Start Task' : 'Mark Complete'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}
