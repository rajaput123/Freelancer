import { useState } from 'react';
import { X, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AvailabilityRange } from '@/types/freelancer';

interface AvailabilityEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (ranges: AvailabilityRange[]) => void;
  existingRanges?: AvailabilityRange[];
}

export function AvailabilityEditor({
  isOpen,
  onClose,
  onSave,
  existingRanges = [],
}: AvailabilityEditorProps) {
  const [ranges, setRanges] = useState<AvailabilityRange[]>(existingRanges);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [available, setAvailable] = useState(true);

  if (!isOpen) return null;

  const handleAddRange = () => {
    if (startDate && endDate) {
      const newRange: AvailabilityRange = {
        startDate,
        endDate,
        available,
      };
      setRanges([...ranges, newRange]);
      setStartDate('');
      setEndDate('');
    }
  };

  const handleRemoveRange = (index: number) => {
    setRanges(ranges.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    onSave(ranges);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50">
      <div className="bg-background rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-large text-on-surface font-semibold">Set Availability</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-variant transition-colors"
          >
            <X className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Add New Range */}
          <div className="rounded-lg bg-surface shadow-sm p-4 space-y-3">
            <h3 className="text-medium text-on-surface font-semibold">Add Date Range</h3>
            
            <div>
              <label className="text-small text-on-surface-variant mb-1 block">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-12 px-3 rounded-lg border border-border bg-background text-on-surface"
              />
            </div>

            <div>
              <label className="text-small text-on-surface-variant mb-1 block">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate}
                className="w-full h-12 px-3 rounded-lg border border-border bg-background text-on-surface"
              />
            </div>

            <div className="flex items-center gap-3">
              <label className="text-small text-on-surface-variant">Status:</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setAvailable(true)}
                  className={`px-3 py-1.5 rounded-full text-tiny font-medium transition-all ${
                    available
                      ? 'bg-success/20 text-success'
                      : 'bg-surface-variant text-on-surface-variant'
                  }`}
                >
                  Available
                </button>
                <button
                  onClick={() => setAvailable(false)}
                  className={`px-3 py-1.5 rounded-full text-tiny font-medium transition-all ${
                    !available
                      ? 'bg-error/20 text-error'
                      : 'bg-surface-variant text-on-surface-variant'
                  }`}
                >
                  Unavailable
                </button>
              </div>
            </div>

            <Button
              onClick={handleAddRange}
              disabled={!startDate || !endDate}
              className="w-full"
            >
              Add Range
            </Button>
          </div>

          {/* Existing Ranges */}
          {ranges.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-medium text-on-surface font-semibold">Current Ranges</h3>
              {ranges.map((range, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-surface shadow-sm p-3 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <div className="text-small text-on-surface font-medium">
                      {new Date(range.startDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}{' '}
                      -{' '}
                      {new Date(range.endDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </div>
                    <div
                      className={`text-tiny mt-1 ${
                        range.available ? 'text-success' : 'text-error'
                      }`}
                    >
                      {range.available ? 'Available' : 'Unavailable'}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveRange(index)}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-error/10 transition-colors"
                  >
                    <X className="w-4 h-4 text-error" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-background border-t border-border p-4 flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
