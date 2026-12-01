'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { QZ } from '@/lib/content';
import { load, save } from '@/lib/store';

export default function Quiz() {
  const [i, setI] = useState(0);
  const [sc, setSc] = useState(0);
  const [pick, setPick] = useState(null);
  const [best, setBest] = useState(null);

  const done = i >= QZ.length;
  useEffect(() => {
    if (!done) return;
    const b = Math.max(sc, load('qbest', 0));
    save('qbest', b);
    setBest(b);
  }, [done, sc]);

  if (done) {
    const b = best ?? sc;
    return (
      <div className="sec calc">
        <div className="out">Your score</div>
        <div className="big">{sc} / {QZ.length}</div>
        <p className="sub">
          {sc >= 4 ? 'Excellent! You know your money basics.' : sc >= 2 ? 'Good start — a few guides will help.' : 'No worries — start with our beginner guides.'} Best: {b}/{QZ.length}
        </p>
        <div className="btns" style={{ justifyContent: 'flex-start' }}>
          <button className="btn" onClick={() => { setI(0); setSc(0); setBest(null); }}>Play again</button>
          <Link className="btn g" href="/guides">Read guides</Link>
        </div>
      </div>
    );
  }

  const [q, opts, ans, why] = QZ[i];
  const choose = j => {
    if (pick !== null) return;
    setPick(j);
    if (j === ans) setSc(s => s + 1);
  };
  return (
    <div className="sec calc">
      <div className="qbar"><i style={{ width: (i / QZ.length) * 100 + '%' }} /></div>
      <div className="out">Question {i + 1} of {QZ.length}</div>
      <h2 style={{ margin: '4px 0 6px' }}>{q}</h2>
      {opts.map((o, j) => (
        <button key={o} className={`opt ${pick !== null && j === ans ? 'ok' : ''} ${pick === j && j !== ans ? 'no' : ''}`} disabled={pick !== null} onClick={() => choose(j)}>{o}</button>
      ))}
      {pick !== null ? (
        <>
          <p className="exp"><b>{pick === ans ? 'Correct. ' : 'Not quite. '}</b>{why}</p>
          <button className="btn" style={{ width: '100%', marginTop: 12 }} onClick={() => { setPick(null); setI(x => x + 1); }}>
            {i + 1 < QZ.length ? 'Next question' : 'See my score'}
          </button>
        </>
      ) : null}
    </div>
  );
}
