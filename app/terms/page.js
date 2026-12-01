import Legal, { legalTitle } from '@/components/Legal';

export const metadata = { title: legalTitle('terms') };

export default function Page() {
  return <Legal k="terms" />;
}
