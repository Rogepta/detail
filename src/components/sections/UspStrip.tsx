import { uspItems } from '@/content/usp';

export function UspStrip() {
  return (
    <section className="border-b border-line" aria-label="Преимущества">
      <div className="max-w-xl mx-auto usp-grid">
        {uspItems.map((item, index) => {
          const borderClass =
            index === 0 ? '' :
            index === 2 ? 'border-l border-line usp-border-desktop-only' :
            'border-l border-line';

          return (
            <div key={item.code} className={`px-7 py-6.5 ${borderClass}`}>
              <span className="block font-mono text-xs tracking-[0.06em] text-accent mb-2">
                {item.code}
              </span>
              <p className="text-sm text-mute leading-snug">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
