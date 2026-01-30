import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { Task, AvailabilityRange } from '@/types/freelancer';
import { cn } from '@/lib/utils';
import { format, isSameDay, parseISO } from 'date-fns';

interface CalendarViewProps {
  tasks: Task[];
  availability?: AvailabilityRange[];
  selectedDate?: Date;
  onDateSelect?: (date: Date | undefined) => void;
}

export function CalendarView({
  tasks,
  availability = [],
  selectedDate,
  onDateSelect,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Get tasks for a specific date
  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => isSameDay(parseISO(task.date), date));
  };

  // Check if date has availability
  const getAvailabilityForDate = (date: Date) => {
    return availability.find((range) => {
      const start = parseISO(range.startDate);
      const end = parseISO(range.endDate);
      return date >= start && date <= end;
    });
  };

  // Custom day renderer
  const renderDay = (date: Date) => {
    const dayTasks = getTasksForDate(date);
    const dayAvailability = getAvailabilityForDate(date);
    const hasTasks = dayTasks.length > 0;
    const isAvailable = dayAvailability?.available ?? true;

    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <span className="text-small">{format(date, 'd')}</span>
        {hasTasks && (
          <div className="absolute bottom-1 flex gap-0.5">
            {dayTasks.slice(0, 3).map((task, idx) => {
              const statusColors = {
                pending: 'bg-warning',
                accepted: 'bg-info',
                in_progress: 'bg-primary',
                completed: 'bg-success',
                cancelled: 'bg-error',
              };
              return (
                <div
                  key={task.id}
                  className={cn(
                    'w-1 h-1 rounded-full',
                    statusColors[task.status]
                  )}
                />
              );
            })}
            {dayTasks.length > 3 && (
              <span className="text-tiny text-on-surface-variant">+{dayTasks.length - 3}</span>
            )}
          </div>
        )}
        {dayAvailability && (
          <div
            className={cn(
              'absolute top-0 right-0 w-1.5 h-1.5 rounded-full',
              isAvailable ? 'bg-success' : 'bg-error'
            )}
          />
        )}
      </div>
    );
  };

  return (
    <div className="rounded-lg bg-surface shadow-md p-4">
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={onDateSelect}
        month={currentMonth}
        onMonthChange={setCurrentMonth}
        className="w-full"
        classNames={{
          months: 'w-full',
          month: 'w-full',
          caption: 'flex justify-center pt-1 relative items-center mb-4',
          caption_label: 'text-medium text-on-surface font-semibold',
          nav: 'flex items-center',
          nav_button: 'h-8 w-8 rounded-lg hover:bg-surface-variant transition-colors',
          nav_button_previous: 'absolute left-1',
          nav_button_next: 'absolute right-1',
          table: 'w-full border-collapse',
          head_row: 'flex',
          head_cell: 'text-tiny text-on-surface-variant font-medium w-10 flex items-center justify-center',
          row: 'flex w-full mt-2',
          cell: 'text-center text-small p-0 relative flex-1',
          day: 'h-10 w-10 rounded-lg hover:bg-surface-variant transition-colors flex items-center justify-center',
          day_selected: 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
          day_today: 'bg-surface-variant font-semibold',
          day_outside: 'text-on-surface-variant opacity-50',
          day_disabled: 'text-on-surface-variant opacity-25',
          day_hidden: 'invisible',
        }}
        modifiersClassNames={{
          selected: 'bg-primary text-primary-foreground',
          today: 'bg-surface-variant',
        }}
      />
    </div>
  );
}
