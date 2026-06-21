import { Eyebrow } from '@/components/ui/Eyebrow';
import { services } from '@/content/services';
import { contacts } from '@/content/contacts';

export function ServicesDatasheet() {
  return (
    <section id="services" className="border-t border-line py-section">
      <div className="max-w-xl mx-auto px-8">

        {/* ── Section head ── */}
        <div className="flex justify-between items-end gap-6 flex-wrap mb-11">
          <div className="flex flex-col gap-4">
            <Eyebrow>Наши услуги</Eyebrow>
            <h2 className="text-[32px] mt-0">Спецификация работ</h2>
          </div>
          <p className="text-sm text-mute max-w-70 leading-relaxed">
            Подробности и итоговую стоимость уточняйте по телефону
            <br />
            <a
              href={contacts.phoneHref}
              className="font-mono text-text hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-1 rounded-sm"
            >
              {contacts.phone}
            </a>
          </p>
        </div>

        {/* ── Датащит ── */}
        <div className="border border-line border-b-0">

          {/* Заголовки колонок */}
          <div className="ds-row bg-surface">
            <div className="font-mono text-[11px] tracking-[0.08em] text-mute px-5 py-3.5">
              код
            </div>
            <div className="font-mono text-[11px] tracking-[0.08em] text-mute px-5 py-3.5 border-l border-line">
              услуга
            </div>
            <div className="ds-head-price font-mono text-[11px] tracking-[0.08em] text-mute px-5 py-3.5 border-l border-line text-right">
              стоимость
            </div>
          </div>

          {/* Строки услуг */}
          {services.map((service) => (
            <div key={service.code} className="ds-row">

              {/* Код */}
              <div className="flex items-center px-5 py-5.5 border-r border-line font-mono text-[13px] text-accent">
                {service.code}
              </div>

              {/* Название + описание */}
              <div className="px-5 py-5.5 border-r border-line">
                <h3 className="font-sans font-medium text-base normal-case tracking-normal text-text mb-1.5">
                  {service.title}
                </h3>
                <p className="text-[13px] text-mute leading-snug max-w-130">
                  {service.description}
                </p>
              </div>

              {/* Цена-бейдж */}
              <div className="ds-price-cell flex items-center justify-end px-5 py-5.5 font-mono text-[13px] text-mute">
                <span className="border border-accent-dim text-accent text-[11px] tracking-[0.04em] px-2.5 py-1.25 whitespace-nowrap">
                  {service.price}
                </span>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
