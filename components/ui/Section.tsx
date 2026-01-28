import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'canvas' | 'surface' | 'gradient';
}

export function Section({
  children,
  className,
  spacing = 'md',
  background = 'canvas',
}: SectionProps) {
  const spacingClasses = {
    sm: 'py-section-sm',
    md: 'py-section-md',
    lg: 'py-section-lg',
    xl: 'py-section-xl',
  };

  const backgroundClasses = {
    canvas: 'bg-canvas',
    surface: 'bg-surface',
    gradient: 'gradient-editorial',
  };

  return (
    <section
      className={cn(
        spacingClasses[spacing],
        backgroundClasses[background],
        className
      )}
    >
      <div className="editorial-container">{children}</div>
    </section>
  );
}
