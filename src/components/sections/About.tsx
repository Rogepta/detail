import { useEffect, useRef, useState } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { HudFrame } from '@/components/ui/HudFrame';
import { about } from '@/content/about';

function StudioVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {visible && (
        prefersReducedMotion ? (
          <img
            src="/video/studio-poster.webp"
            alt="Студия детейлинга"
            className="w-full h-full object-cover max-h-[70vh] md:max-h-none"
          />
        ) : (
          <video
            src="/video/studio-web-muted.mp4"
            poster="/video/studio-poster.webp"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover max-h-[70vh] md:max-h-none"
          />
        )
      )}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-line py-section">
      <div className="max-w-xl mx-auto px-8">
        <div className="about-grid">

          {/* ── Левая колонка: видео студии ── */}
          <HudFrame tag="STUDIO" ratio="9/16">
            <StudioVideo />
          </HudFrame>

          {/* ── Правая колонка: текст ── */}
          <div className="flex flex-col gap-5">
            <Eyebrow>{about.eyebrow}</Eyebrow>

            <h2 className="text-[30px] mt-0">{about.heading}</h2>

            <div className="flex flex-col gap-4">
              {about.paragraphs.map((text, i) => (
                <p key={i} className="text-mute text-[15px] leading-relaxed max-w-120">
                  {text}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
