import Legal, { legalTitle } from '@/components/Legal';

export const metadata = { title: legalTitle('affiliate') };

export default function Page() {
  return <Legal k="affiliate" />;
}
