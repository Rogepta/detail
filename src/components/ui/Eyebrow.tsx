export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="w-4.5 h-0.5 shrink-0 bg-accent" aria-hidden="true" />
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-mute">
        {children}
      </span>
    </div>
  );
}
