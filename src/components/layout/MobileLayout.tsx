import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  showHeader?: boolean;
  headerContent?: ReactNode;
  bottomNav?: ReactNode;
}

export function MobileLayout({ 
  children, 
  className,
  showHeader = false,
  headerContent,
  bottomNav 
}: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col w-full relative">
      {showHeader && headerContent && (
        <header className="sticky top-0 z-50 bg-background">
          {headerContent}
        </header>
      )}
      
      <main className={cn(
        'flex-1 overflow-y-auto bg-background',
        bottomNav && 'pb-16',
        className
      )}>
        {children}
      </main>
      
      {bottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 w-full bg-background mobile-safe-bottom z-50">
          {bottomNav}
        </nav>
      )}
    </div>
  );
}
