import Legal from '@/components/Legal';

// Same URL as the existing Fingameon finance sites.
export const metadata = { title: 'Privacy Policy', alternates: { canonical: '/privacy/' } };

export default function Page() {
  return <Legal k="privacy" />;
}
