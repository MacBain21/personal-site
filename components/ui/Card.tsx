import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface border border-border rounded-lg p-6',
        hover && 'transition-all duration-300 hover:shadow-lg hover:border-accent-500/20',
        className
      )}
    >
      {children}
    </div>
  );
}
