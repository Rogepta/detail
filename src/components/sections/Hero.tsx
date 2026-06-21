import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { HudFrame } from '@/components/ui/HudFrame';
import { contacts } from '@/content/contacts';

const whatsappHref = contacts.socials.find((s) => s.platform === 'whatsapp')?.href ?? '#';

export function Hero() {
  return (
    <section className="border-b border-line py-16 md:py-20">
      <div className="max-w-xl mx-auto px-8">
        <div className="hero-grid">

          {/* ── Левая колонка: текст + CTA ── */}
          <div className="flex flex-col gap-5">
            <Eyebrow>Студия детейлинга · СПб</Eyebrow>

            <h1 className="text-[36px] md:text-[46px] max-w-130">
              Идеальный кузов начинается с диагностики
            </h1>

            <p className="text-mute text-[15px] leading-relaxed max-w-110">
              Перед тем как взяться за полировку, плёнку или химчистку — мы осматриваем
              автомобиль, как инженеры: точка за точкой. Дальше — только проверенные
              материалы и сертифицированные технологии.
            </p>

            <div className="flex flex-wrap gap-3.5 mt-1">
              <Button variant="fill" href="#contact">
                Записаться на диагностику
              </Button>
              <Button
                variant="ghost"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в WhatsApp
              </Button>
            </div>
          </div>

          {/* ── Правая колонка: фото команды ── */}
          <div className="max-h-[80vh] md:max-h-none">
            <HudFrame tag="CREW.04 / KRYTEX" scanLine ratio="3/4">
              <img
                src="/images/team-krytex.webp"
                alt="Команда Detail. Auto с сертификатом партнёра KRYTEX"
                className="w-full h-full object-cover"
              />
            </HudFrame>
          </div>

        </div>
      </div>
    </section>
  );
}
