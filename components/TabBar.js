'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  ['/', 'Home', <path key="h" d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />],
  ['/banks', 'Banks', <path key="b" d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" />],
  ['/find', 'Loan Info', <path key="f" d="M12 5v14M5 12h14" />],
  ['/tools', 'Tools', <g key="t"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" /></g>],
  ['/guides', 'Guides', <g key="g"><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></g>],
];

export default function TabBar() {
  const p = usePathname() || '/';
  const active = href => (href === '/' ? p === '/' : p.startsWith(href) || (href === '/tools' && p.startsWith('/quiz')));
  return (
    <nav className="tabs">
      <div className="col">
        {TABS.map(([href, label, icon]) => {
          const svg = <svg viewBox="0 0 24 24">{icon}</svg>;
          return (
            <Link key={href} href={href} className={`${active(href) ? 'on' : ''} ${href === '/find' ? 'mid' : ''}`}>
              {href === '/find' ? <span>{svg}</span> : svg}
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
