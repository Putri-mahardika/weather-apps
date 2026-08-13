import React from 'react';

interface StatCardProps {
  icon: React.ComponentType<{className?: string;strokeWidth?: number;}>;
  title: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function StatCard({ icon: Icon, title, hint, children, className = '' }: StatCardProps) {
  return (
    <section className={`flex flex-col rounded-card border border-line bg-surface p-5 ${className}`}>
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-inkFaint" strokeWidth={2} />
        <h3 className="text-[13px] font-semibold uppercase tracking-wide text-inkMuted">{title}</h3>
      </div>
      <div className="mt-3 flex-1">{children}</div>
      {hint && <p className="mt-3 text-[12px] leading-snug text-inkFaint">{hint}</p>}
    </section>);

}