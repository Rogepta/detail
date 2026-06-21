export interface PhotoSlotProps {
  label: string;
  alt?: string;
  className?: string;
}

export function PhotoSlot({ label, alt, className = '' }: PhotoSlotProps) {
  return (
    <div
      role="img"
      aria-label={alt ?? label}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `repeating-linear-gradient(
          45deg,
          var(--color-surface) 0px,
          var(--color-surface) 8px,
          var(--color-surface-2) 8px,
          var(--color-surface-2) 16px
        )`,
      }}
    >
      <span className="font-mono text-xs tracking-widest text-mute-2 select-none px-3 text-center leading-relaxed">
        {label}
      </span>
    </div>
  );
}
