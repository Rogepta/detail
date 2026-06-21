import { workExamples } from '@/content/workExamples';
import { HudFrame } from '@/components/ui/HudFrame';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';

export function WorkGrid() {
  return (
    <section id="work" className="py-section bg-bg-soft">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-heading text-text mb-10">Наши работы</h2>

        {/* CSS masonry via columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {workExamples.map((item) => (
            <div key={item.id} className={`break-inside-avoid mb-4${item.isBeforeAfter ? ' hidden sm:block' : ''}`}>
              <HudFrame tag={item.category}>
                {item.isBeforeAfter ? (
                  <div className="aspect-4/3">
                    <BeforeAfterSlider
                      beforeImage={item.afterImage!}
                      afterImage={item.beforeImage!}
                      beforeAlt={`${item.title} — до`}
                      afterAlt={`${item.title} — после`}
                    />
                  </div>
                ) : (
                  <img
                    src={`/images/work/${item.image}`}
                    alt={item.title}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                )}
                <div className="px-3 py-2 border-t border-line">
                  <p className="text-sm text-mute leading-snug">{item.title}</p>
                </div>
              </HudFrame>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
