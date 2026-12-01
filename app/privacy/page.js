import Legal, { legalTitle } from '@/components/Legal';

export const metadata = { title: legalTitle('privacy') };

export default function Page() {
  return <Legal k="privacy" />;
}
