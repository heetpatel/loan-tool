'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { A, TOOLS, cat, artUrl } from '@/lib/content';
import { BK, ctry, bankUrl } from '@/lib/banks';

export function openSearch() {
  window.dispatchEvent(new Event('open-search'));
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const input = useRef(null);
  const path = usePathname();

  useEffect(() => { setOpen(false); setQ(''); }, [path]);
  useEffect(() => {
    const on = () => { setOpen(true); window.scrollTo(0, 0); setTimeout(() => input.current?.focus(), 50); };
    window.addEventListener('open-search', on);
    return () => window.removeEventListener('open-search', on);
  }, []);

  const v = q.trim().toLowerCase();
  const hits = v ? [
    ...A.filter(a => (a.t + ' ' + a.d).toLowerCase().includes(v)).map(a => [artUrl(a), a.t, cat(a.cat).name]),
    ...BK.filter(b => (b.n + ' ' + ctry(b.c).n).toLowerCase().includes(v)).map(b => [bankUrl(b), b.n, 'Bank · ' + ctry(b.c).n]),
    ...TOOLS.filter(t => t[2].toLowerCase().includes(v)).map(t => [t[0], t[2], 'Tool']),
  ].slice(0, 6) : [];

  return (
    <header className="top">
      <div className="col">
        <Link className="logo" href="/"><i>₹</i>Loan Tool</Link>
        <button className="ib" aria-label="Search" onClick={() => { setOpen(o => !o); setTimeout(() => input.current?.focus(), 50); }}>
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        </button>
      </div>
      <div className={`col ${open ? 'on' : ''}`} id="sbox">
        <input ref={input} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search banks, loans, EMI…" autoComplete="off" aria-label="Search" />
        <div id="sres">
          {v && !hits.length ? <Link href="/guides">No results — browse guides<small>Guides</small></Link> : null}
          {hits.map(h => <Link key={h[0]} href={h[0]}>{h[1]}<small>{h[2]}</small></Link>)}
        </div>
      </div>
    </header>
  );
}
