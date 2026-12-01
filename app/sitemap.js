import { SITE } from '@/lib/site';
import { A, CATS, artUrl } from '@/lib/content';
import { BK, CTRY, bankUrl } from '@/lib/banks';

export const dynamic = 'force-static';

export default function sitemap() {
  const paths = [
    '/', '/find/', '/banks/', '/guides/', '/tools/', '/tools/emi-calculator/', '/tools/sip-calculator/', '/quiz/',
    '/about/', '/contact/', '/affiliate/', '/terms/', '/privacy/',
    ...CTRY.map(c => `/banks/${c.id}/`),
    ...BK.map(b => bankUrl(b) + '/'),
    ...CATS.map(c => `/guides/${c.id}/`),
    ...A.map(a => artUrl(a) + '/'),
  ];
  return paths.map(p => ({ url: SITE.url + p }));
}
