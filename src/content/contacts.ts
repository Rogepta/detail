export interface SocialLink {
  platform: 'whatsapp' | 'telegram' | 'max' | 'vk' | 'instagram';
  label: string;
  href: string;
}

export interface Contacts {
  phone: string;
  phoneHref: string;
  socials: SocialLink[];
  address: string;
  hours: string;
}

export const contacts: Contacts = {
  phone: '+7 (931) 304-04-44',
  phoneHref: 'tel:+79313040444',

  socials: [
    {
      platform: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=79045552626',
    },
    {
      platform: 'telegram',
      label: 'Telegram',
      href: 'https://t.me/detailautospb',
    },
    {
      platform: 'max',
      label: 'MAX',
      href: 'https://max.ru/join/j9vwYpRA-ZRUmjbbnA0NJmKdJM4RqpziScN-Uy_YqJk',
    },
    {
      platform: 'vk',
      label: 'ВКонтакте',
      href: 'https://vk.com/detail.autovk',
    },
    {
      platform: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/detail.autospb',
    },
  ],

  address: 'Санкт-Петербург, ул. Шаврова, 26',
  hours: 'Ежедневно 10:00–20:00',
};
