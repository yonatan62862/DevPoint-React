import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://atarim-digital.com';

const ROUTE_META: Record<
  string,
  { title: string; description: string }
> = {
  '/': {
    title: 'DevPoint – Web Development & Digital Products',
    description:
      'WordPress sites and digital products with clean code and thoughtful design. Tel Aviv, Israel. Web development, UI/UX, and custom solutions.',
  },
  '/projects': {
    title: 'Projects – DevPoint',
    description:
      'Selected work: ETL, Dekel Tours, Plasgad, Fattal Gifts. Web development and design projects by DevPoint.',
  },
  '/special-offer': {
    title: 'Special Offer – 1,000 ₪ Discount | DevPoint',
    description:
      'Professional website in 3 business days. Claim your 1,000 NIS discount. Custom design, mobile-friendly, SEO optimized.',
  },
  '/accessibility': {
    title: 'Accessibility Statement – DevPoint',
    description: 'Our commitment to digital accessibility. DevPoint accessibility statement and contact.',
  },
  '/privacy': {
    title: 'Privacy Policy – DevPoint',
    description: 'How DevPoint collects and uses your information. Privacy policy.',
  },
  '/cookies': {
    title: 'Cookie Policy – DevPoint',
    description: 'How we use cookies on the DevPoint website.',
  },
};

const DEFAULT_META = {
  title: 'DevPoint – Web Development & Digital Products',
  description:
    'WordPress sites and digital products with clean code and thoughtful design. Tel Aviv, Israel.',
};

export default function SEO() {
  const { pathname } = useLocation();
  const meta = ROUTE_META[pathname] ?? DEFAULT_META;
  const canonical = `${BASE_URL}${pathname === '/' ? '' : pathname}`;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
    </Helmet>
  );
}
