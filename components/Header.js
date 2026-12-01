import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Header() {
  return (
    <header className="top">
      <div className="col">
        <Link className="logo" href="/"><i>₹</i>{SITE.name}</Link>
      </div>
    </header>
  );
}
