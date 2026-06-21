import { Clock, MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { contacts } from '@/content/contacts';

const whatsapp = contacts.socials.find((s) => s.platform === 'whatsapp')!;
const telegram = contacts.socials.find((s) => s.platform === 'telegram')!;
const max = contacts.socials.find((s) => s.platform === 'max')!;
const vk = contacts.socials.find((s) => s.platform === 'vk')!;
const instagram = contacts.socials.find((s) => s.platform === 'instagram')!;

const INFO_ITEMS = [
  {
    icon: <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />,
    label: 'Адрес',
    content: contacts.address,
    href: undefined as string | undefined,
  },
  {
    icon: <Clock size={16} strokeWidth={1.6} aria-hidden="true" />,
    label: 'Часы работы',
    content: contacts.hours,
    href: undefined as string | undefined,
  },
  {
    icon: <Navigation size={16} strokeWidth={1.6} aria-hidden="true" />,
    label: 'Как добраться',
    content: 'Подробная инструкция — ссылка на Яндекс.Карты',
    href: 'https://yandex.ru/maps/org/detail_auto/106292160454/?ll=30.241856%2C60.027323&z=16',
  },
] as const;

// Метки для соцсетей, у которых нет иконки в lucide-react
const BRAND_LABEL: Record<string, string> = {
  max: 'MAX',
  vk: 'VK',
  instagram: 'IG',
};

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-b border-line py-section"
      style={{ background: 'var(--color-bg-soft)' }}
    >
      <div className="max-w-xl mx-auto px-8">
        <div className="contact-grid">

          {/* ── Левая колонка ── */}
          <div>
            <Eyebrow>Контакты</Eyebrow>

            <h2 className="text-[28px] mt-4 mb-1">Записаться на диагностику</h2>

            <a
              href={contacts.phoneHref}
              className="font-heading text-[40px] font-semibold tracking-[0.01em] text-text hover:text-accent transition-colors duration-150 block my-3.5"
              aria-label={`Позвонить: ${contacts.phone}`}
            >
              {contacts.phone}
            </a>

            {/* CTA-кнопки */}
            <div className="flex flex-wrap gap-3.5 mb-7">
              <Button variant="fill" href={whatsapp.href} target="_blank" rel="noopener noreferrer">
                {whatsapp.label}
              </Button>
              <Button variant="ghost" href={telegram.href} target="_blank" rel="noopener noreferrer">
                {telegram.label}
              </Button>
            </div>

            {/* Соцсети: квадратные ссылки 38×38 */}
            <div className="flex gap-3">
              {[max, vk, instagram].map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9.5 h-9.5 border border-line-2 flex items-center justify-center font-mono text-[11px] text-mute hover:border-accent hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                >
                  {BRAND_LABEL[social.platform]}
                </a>
              ))}
            </div>
          </div>

          {/* ── Правая колонка: адрес, часы, маршрут ── */}
          <div className="flex flex-col gap-5.5 mt-2">
            {INFO_ITEMS.map(({ icon, label, content, href }) => (
              <div key={label} className="flex gap-3.5 items-start">
                <span className="text-accent mt-0.75 shrink-0">{icon}</span>
                <div>
                  <h4 className="font-mono text-[13px] tracking-[0.06em] text-mute uppercase font-normal mb-1">
                    {label}
                  </h4>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-text hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-1 rounded-sm"
                    >
                      {content}
                    </a>
                  ) : (
                    <p className="text-sm text-text">{content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
