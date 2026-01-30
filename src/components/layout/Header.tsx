import { ArrowLeft, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function Header({ title, showBack = false, rightAction }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between h-14 px-4 bg-background shadow-sm">
      <div className="flex items-center gap-3">
        {showBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="h-11 w-11 -ml-2"
          >
            <ArrowLeft className="w-6 h-6 text-on-surface" />
          </Button>
        )}
        <h1 className="text-large text-on-surface font-semibold">{title}</h1>
      </div>
      
      {rightAction || (
        <Button variant="ghost" size="icon" className="h-11 w-11 -mr-2">
          <MoreVertical className="w-6 h-6 text-on-surface" />
        </Button>
      )}
    </div>
  );
}
