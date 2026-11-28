import { Helmet } from 'react-helmet-async';
import { BUSINESS } from '../lib/constants';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  schema?: object | object[];
}

export const SITE_ORIGIN = 'https://eyneya.com';
const OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'AccountingService'],
  name: BUSINESS.name,
  description:
    'Premium tax preparation, planning, advisory, and strategy services for individuals, self-employed professionals, and business owners.',
  url: `${SITE_ORIGIN}/`,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Kennesaw' },
    { '@type': 'City', name: 'Marietta' },
    { '@type': 'State', name: 'Georgia' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  priceRange: '$$',
  serviceType: ['Tax Preparation', 'Tax Planning', 'Tax Advisory', 'Tax Strategy', 'Tax Compliance'],
};

function pageUrl(path?: string) {
  if (!path || path === '/') return `${SITE_ORIGIN}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export default function Seo({ title, description, path, schema }: SeoProps) {
  const fullTitle = title.includes(BUSINESS.name)
    ? title
    : `${title} | ${BUSINESS.name} — Kennesaw, GA Tax Advisor`;
  const url = pageUrl(path);
  const schemas = [localBusinessSchema, ...(Array.isArray(schema) ? schema : schema ? [schema] : [])];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={BUSINESS.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={BUSINESS.name} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
