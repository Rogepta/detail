import React from 'react';

interface CornerProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
}

const Corner = ({ position }: CornerProps) => {
  const base = 'absolute w-[18px] h-[18px] border-accent z-3';
  const sides: Record<CornerProps['position'], string> = {
    tl: 'top-[-1px] left-[-1px] border-t-2 border-l-2',
    tr: 'top-[-1px] right-[-1px] border-t-2 border-r-2',
    bl: 'bottom-[-1px] left-[-1px] border-b-2 border-l-2',
    br: 'bottom-[-1px] right-[-1px] border-b-2 border-r-2',
  };
  return <span className={`${base} ${sides[position]}`} aria-hidden="true" />;
};

export interface HudFrameProps {
  children: React.ReactNode;
  tag?: string;
  scanLine?: boolean;
  className?: string;
  ratio?: string;
}

export function HudFrame({ children, tag, scanLine = false, className = '', ratio }: HudFrameProps) {
  return (
    <div
      className={`relative border border-line-2 bg-surface overflow-hidden ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />

      {tag && (
        <span
          className="absolute top-3 left-3 z-3 font-mono text-[11px] tracking-[0.06em] text-accent border border-accent-dim px-2 py-0.75"
          style={{ background: 'rgba(13,15,17,0.7)' }}
        >
          {tag}
        </span>
      )}

      {scanLine && <span className="hud-scan-line" aria-hidden="true" />}

      {children}
    </div>
  );
}
