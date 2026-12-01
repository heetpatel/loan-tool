'use client';
import { useState } from 'react';
import { LEGAL } from '@/lib/legal';
import { SITE } from '@/lib/site';

function Sections({ list }) {
  return list.map(([h, ps]) => (
    <section key={h}>
      <h2>{h}</h2>
      {ps.map(p => <p key={p} dangerouslySetInnerHTML={{ __html: p }} />)}
    </section>
  ));
}

export default function Legal({ k }) {
  const L = LEGAL[k];
  const [tab, setTab] = useState('india');
  return (
    <div className="legal">
      <h1>{L.title}</h1>
      <p className="meta">Effective date: {SITE.effective}</p>
      <div className="tabsw" role="tablist">
        <button role="tab" aria-selected={tab === 'india'} className={tab === 'india' ? 'on' : ''} onClick={() => setTab('india')}>Indian User</button>
        <button role="tab" aria-selected={tab === 'intl'} className={tab === 'intl' ? 'on' : ''} onClick={() => setTab('intl')}>Non-Indian User</button>
      </div>
      <div className="prose">
        <p>{L.intro}</p>
        {L.common ? <Sections list={L.common} /> : null}
        <Sections list={L[tab]} />
      </div>
    </div>
  );
}
