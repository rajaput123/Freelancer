import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { BottomNav } from '@/components/layout/BottomNav';
import { Header } from '@/components/layout/Header';
import { CalendarView } from '@/components/calendar/CalendarView';
import { EventCard } from '@/components/calendar/EventCard';
import { AvailabilityEditor } from '@/components/calendar/AvailabilityEditor';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Task, AvailabilityRange } from '@/types/freelancer';
import { format, isSameDay, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';

export default function Calendar() {
  const { tasks, profile, setProfile } = useApp();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [showAvailabilityEditor, setShowAvailabilityEditor] = useState(false);

  const availability = profile?.availability || [];

  const selectedDateTasks = selectedDate
    ? tasks.filter((task) => isSameDay(parseISO(task.date), selectedDate))
    : [];

  const handleSaveAvailability = (ranges: AvailabilityRange[]) => {
    if (profile) {
      setProfile({
        ...profile,
        availability: ranges,
      });
    }
  };

  return (
    <MobileLayout
      bottomNav={<BottomNav />}
      showHeader
      headerContent={<Header title="Calendar" />}
    >
      <div className="min-h-full bg-white pb-24">
        <div className="px-5 pt-6 pb-6">
          {/* Calendar View */}
          <CalendarView
            tasks={tasks}
            availability={availability}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
        </div>

        {/* Selected Date Info */}
        {selectedDate && (
          <div className="px-5 pb-6">
            <div className="rounded-lg bg-white border-2 border-border shadow-md p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl text-on-surface font-bold">
                  {format(selectedDate, 'EEEE, MMMM d')}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const prevDay = new Date(selectedDate);
                      prevDay.setDate(prevDay.getDate() - 1);
                      setSelectedDate(prevDay);
                    }}
                    className="w-10 h-10 rounded-lg bg-white border-2 border-border flex items-center justify-center hover:bg-surface-variant transition-colors shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5 text-on-surface" />
                  </button>
                  <button
                    onClick={() => {
                      const nextDay = new Date(selectedDate);
                      nextDay.setDate(nextDay.getDate() + 1);
                      setSelectedDate(nextDay);
                    }}
                    className="w-10 h-10 rounded-lg bg-white border-2 border-border flex items-center justify-center hover:bg-surface-variant transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5 text-on-surface" />
                  </button>
                </div>
              </div>

              {/* Availability Status */}
              {(() => {
                const dayAvailability = availability.find((range) => {
                  const start = parseISO(range.startDate);
                  const end = parseISO(range.endDate);
                  return selectedDate >= start && selectedDate <= end;
                });

                if (dayAvailability) {
                  return (
                    <div
                      className={cn(
                        'mb-4 px-4 py-3 rounded-lg text-sm font-semibold border-2',
                        dayAvailability.available
                          ? 'bg-success/10 border-success/30 text-success'
                          : 'bg-error/10 border-error/30 text-error'
                      )}
                    >
                      {dayAvailability.available ? '✓ Available' : '✗ Unavailable'}
                    </div>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        )}

        {/* Tasks for Selected Date */}
        <div className="px-5 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-on-surface font-bold">
              Tasks ({selectedDateTasks.length})
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAvailabilityEditor(true)}
              className="gap-2 border-2 border-border shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Availability
            </Button>
          </div>

          {selectedDateTasks.length > 0 ? (
            <div className="space-y-3">
              {selectedDateTasks.map((task) => (
                <EventCard key={task.id} task={task} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-white border-2 border-border shadow-md p-12 text-center">
              <CalendarIcon className="w-12 h-12 text-on-surface-variant mx-auto mb-4" />
              <p className="text-sm text-on-surface-variant font-medium">
                No tasks scheduled for this date
              </p>
            </div>
          )}
        </div>

        {/* Availability Editor Modal */}
        <AvailabilityEditor
          isOpen={showAvailabilityEditor}
          onClose={() => setShowAvailabilityEditor(false)}
          onSave={handleSaveAvailability}
          existingRanges={availability}
        />
      </div>
    </MobileLayout>
  );
}
