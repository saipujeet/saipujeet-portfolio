import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

export function Card({ children, interactive = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={`${interactive ? 'glass-panel-interactive' : 'glass-panel'} rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
