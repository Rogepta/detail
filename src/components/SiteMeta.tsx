import { Helmet } from 'react-helmet-async';

const TITLE       = 'DETAIL.AUTO — студия детейлинга в Санкт-Петербурге';
const DESCRIPTION =
  'Профессиональный детейлинг автомобилей: PPF, полировка, керамика, химчистка, оклейка виниловой плёнкой и реставрация кожи. ' +
  'Работаем ежедневно — по адресу ул. Шаврова, 26, Санкт-Петербург.';
const OG_IMAGE    = '/video/studio-poster.webp';

export function SiteMeta() {
  return (
    <Helmet>
      <html lang="ru" />
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />

      {/* Open Graph */}
      <meta property="og:type"        content="website" />
      <meta property="og:title"       content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:image"       content={OG_IMAGE} />
      <meta property="og:locale"      content="ru_RU" />

      {/* Twitter Card */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={TITLE} />
      <meta name="twitter:description" content={DESCRIPTION} />
      <meta name="twitter:image"       content={OG_IMAGE} />
    </Helmet>
  );
}
