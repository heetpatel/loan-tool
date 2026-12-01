import Legal from '@/components/Legal';

// Same URL as the existing Fingameon finance sites.
export const metadata = { title: 'Terms & Conditions', alternates: { canonical: '/terms/' } };

export default function Page() {
  return <Legal k="terms" />;
}
