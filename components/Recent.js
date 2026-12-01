'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { A, TIPS, artUrl } from '@/lib/content';
import { load, save } from '@/lib/store';
import { ArticleRow, Sec } from './ui';

// Records an article as recently read.
export function TrackRead({ id }) {
  useEffect(() => {
    const r = load('recent', []).filter(x => x !== id);
    r.unshift(id);
    save('recent', r.slice(0, 6));
  }, [id]);
  return null;
}

// Shows "Continue reading" on the home page when the visitor has read something.
export function ContinueReading() {
  const [list, setList] = useState([]);
  useEffect(() => {
    setList(load('recent', []).map(id => A.find(a => a.id === id)).filter(Boolean).slice(0, 3));
  }, []);
  if (!list.length) return null;
  return (
    <Sec label="Continue reading">
      <div className="list">{list.map(a => <ArticleRow key={a.id} a={a} />)}</div>
    </Sec>
  );
}

// Tip changes daily; picked on the client so the static page stays fresh.
export function TipOfDay() {
  const [i, setI] = useState(0);
  useEffect(() => setI(new Date().getDate() % TIPS.length), []);
  const [text, id] = TIPS[i];
  const a = A.find(x => x.id === id);
  return (
    <Link className="tip" href={artUrl(a)}>
      <span className="pill">Tip of the day</span><b>{text}</b><span className="go">Learn why ›</span>
    </Link>
  );
}
