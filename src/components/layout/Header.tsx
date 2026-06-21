import { Phone } from 'lucide-react';
import { contacts } from '@/content/contacts';

const NAV_LINKS = [
  { href: '#about',    label: 'О нас' },
  { href: '#work',     label: 'Примеры работ' },
  { href: '#services', label: 'Услуги' },
  { href: '#contact',  label: 'Контакты' },
] as const;

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-line"
      style={{ background: 'rgba(13,15,17,0.92)', backdropFilter: 'blur(6px)' }}
    >
      <div className="max-w-xl mx-auto px-8 flex items-center justify-between h-19">

        {/* Логотип */}
        <a
          href="#"
          className="flex flex-col leading-none gap-0.75 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-sm"
          aria-label="DETAIL.AUTO — главная"
        >
          <span className="font-heading text-xl font-semibold tracking-[0.04em] text-text">
            DETAIL.AUTO
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-mute">
            STUDIO&nbsp;·&nbsp;SAINT&nbsp;PETERSBURG
          </span>
        </a>

        {/* Навигация — скрыта на мобильных */}
        <nav aria-label="Основная навигация" className="hidden md:flex gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm text-mute transition-colors duration-150 hover:text-text focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Телефон */}
        <a
          href={contacts.phoneHref}
          className="flex items-center gap-2.5 font-mono text-sm text-text transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-sm"
          aria-label={`Позвонить: ${contacts.phone}`}
        >
          <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
          <span className="hidden sm:inline">{contacts.phone}</span>
        </a>

      </div>
    </header>
  );
}
