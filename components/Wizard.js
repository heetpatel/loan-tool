'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { A, artUrl } from '@/lib/content';
import { CTRY, BK, PURP, ctry, money } from '@/lib/banks';
import { load, save } from '@/lib/store';
import { Ad, BankRow, Sec } from './ui';

const STEPS = [
  { k: 'ctry', q: 'Where do you live?', h: 'We will show banks in your country.', opts: CTRY.map(c => [c.id, c.n]) },
  { k: 'p', q: 'What do you need the loan for?', h: 'Pick the closest match.', opts: Object.keys(PURP).map(k => [k, k + ' loan']) },
  { k: 'amt', q: 'How much do you need?', h: 'Move the slider.' },
  { k: 'inc', q: 'What is your monthly income?', h: 'Take-home income after tax.' },
  { k: 'job', q: 'How do you earn?', h: '', opts: [['sal', 'Salaried'], ['self', 'Self-employed'], ['biz', 'Business owner'], ['stu', 'Student / not working']] },
  { k: 'cs', q: 'How is your credit score?', h: 'Not sure? Pick “I don’t know”.', opts: [['3', 'Excellent'], ['2', 'Good'], ['1', 'Fair'], ['0', 'Poor'], ['u', 'I don’t know']] },
];
const MSGS = ['Checking your profile…', 'Estimating your EMI…', 'Finding banks for you…'];

export default function Wizard() {
  const [S, setS] = useState({});
  const [st, setSt] = useState(0);
  const [phase, setPhase] = useState('ask'); // ask | load | done
  const [msg, setMsg] = useState(0);
  const [picked, setPicked] = useState(null);

  useEffect(() => { setS(load('wz', {})); }, []);
  useEffect(() => { save('wz', S); }, [S]);
  useEffect(() => { window.scrollTo(0, 0); }, [st, phase]);
  useEffect(() => {
    if (phase !== 'load') return;
    setMsg(0);
    const t = [1, 2].map(i => setTimeout(() => setMsg(i), i * 900));
    const end = setTimeout(() => setPhase('done'), 2700);
    return () => { t.forEach(clearTimeout); clearTimeout(end); };
  }, [phase]);

  const c = ctry(S.ctry || 'india');
  const next = () => { if (st + 1 >= STEPS.length) setPhase('load'); else setSt(st + 1); };

  if (phase === 'load') {
    return (
      <>
        <div className="ld"><div className="spin" /><b>{MSGS[msg]}</b><p className="sub">This takes a moment</p></div>
        <Ad />
      </>
    );
  }

  if (phase === 'done') return <Result S={S} c={c} restart={() => { setSt(0); setPhase('ask'); }} />;

  const step = STEPS[st];
  const range = step.k === 'amt' ? c.amt : step.k === 'inc' ? c.inc : null;
  const val = range ? (S[step.k] != null && S[step.k] >= range[0] && S[step.k] <= range[1] ? S[step.k] : range[3]) : null;

  const choose = v => {
    setPicked(v);
    setS(s => ({ ...s, [step.k]: v }));
    setTimeout(() => { setPicked(null); next(); }, 180);
  };

  return (
    <>
      <div className="wh">
        <button className="ib" aria-label="Back" style={{ visibility: st ? 'visible' : 'hidden' }} onClick={() => setSt(st - 1)}>
          <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="qbar" style={{ flex: 1, margin: 0 }}><i style={{ width: ((st + 1) / (STEPS.length + 1)) * 100 + '%' }} /></div>
        <span className="meta">{st + 1}/{STEPS.length}</span>
      </div>
      <h1>{step.q}</h1>
      {step.h ? <p className="sub">{step.h}</p> : null}
      <div className="sec">
        {step.opts ? step.opts.map(([v, label]) => (
          <button key={v} className={`opt wo ${(picked ?? S[step.k]) === v ? 'ok' : ''}`} onClick={() => choose(v)}>
            {label}<span>›</span>
          </button>
        )) : (
          <>
            <div className="calc">
              <div className="big">{money(val, c)}</div>
              <input type="range" min={range[0]} max={range[1]} step={range[2]} value={val} aria-label={step.q}
                onChange={e => setS(s => ({ ...s, [step.k]: +e.target.value }))} />
              <div className="h2r"><span>{money(range[0], c)}</span><span>{money(range[1], c)}</span></div>
            </div>
            <button className="btn" style={{ width: '100%', marginTop: 14 }} onClick={() => { setS(s => ({ ...s, [step.k]: val })); next(); }}>Continue</button>
          </>
        )}
      </div>
      <Ad size="s" />
    </>
  );
}

function Result({ S, c, restart }) {
  const type = PURP[S.p] ? S.p : 'Personal';
  const P = PURP[type];
  const amt = S.amt ?? c.amt[3], inc = S.inc ?? c.inc[3];
  const R = P.r / 1200, N = P.y * 12;
  const emi = (amt * R * (1 + R) ** N) / ((1 + R) ** N - 1);
  const ratio = emi / inc;
  const sc = (S.cs === 'u' || S.cs == null ? 1 : +S.cs) + (ratio < 0.3 ? 2 : ratio < 0.5 ? 1 : 0) + (S.job === 'stu' ? -1 : 0);
  const lv = sc >= 4 ? ['Strong', '#34d399', 90] : sc >= 3 ? ['Good', '#06b6d4', 70] : sc >= 2 ? ['Fair', '#fbbf24', 48] : ['Low', '#f472b6', 25];
  const banks = BK.filter(b => b.c === c.id && b.t.includes(type));
  const guide = A.find(a => a.id === P.g);
  const tips = [
    ratio >= 0.4 ? 'Your EMI would be a large share of income — try a smaller amount or longer tenure.' : 'Your EMI looks manageable for your income.',
    S.cs === '0' || S.cs === '1' ? 'Improving your credit score can unlock better rates.' : 'A good credit score helps you negotiate a lower rate.',
    S.job === 'stu' ? 'Banks usually need regular income — a co-applicant may help.' : 'Keep income proof and bank statements ready.',
  ];

  return (
    <>
      <div className="res2">
        <p className="hey">Your loan match</p>
        <h1>{type} loan · {money(amt, c)}</h1>
        <div className="mtr">
          <div className="mt"><i style={{ width: lv[2] + '%', background: lv[1] }} /></div>
          <div className="sh"><span>Approval chances</span><b style={{ color: lv[1] }}>{lv[0]}</b></div>
        </div>
        <div className="kv">
          <div><small>Est. EMI</small><b>{money(emi, c)}</b></div>
          <div><small>Tenure</small><b>{P.y} yrs</b></div>
          <div><small>Example rate</small><b>{P.r}%</b></div>
        </div>
      </div>
      <p className="meta" style={{ marginTop: 8 }}>Estimate only, based on an example rate. Loan Tool is not a lender — the bank decides approval and the final rate.</p>
      <Ad />
      <Sec label={`Banks in ${c.n} offering ${type.toLowerCase()} loans`}>
        <div className="list">
          {banks.length ? banks.map(b => <BankRow key={b.id} b={b} />) : (
            <div className="row"><span className="tx"><b>No listed bank for this type yet</b><small>Try another loan type</small></span></div>
          )}
        </div>
      </Sec>
      <Sec label="What this means for you">
        <div className="list">
          {tips.map(x => <div className="row" key={x}><span className="ic">✓</span><span className="tx"><b style={{ fontWeight: 500 }}>{x}</b></span></div>)}
        </div>
      </Sec>
      {guide ? (
        <Link className="next" href={artUrl(guide)}><div><small>Read before you apply</small><b>{guide.t}</b></div><span>›</span></Link>
      ) : null}
      <div className="sec btns">
        <Link className="btn" href="/tools/emi-calculator">Try other EMI options</Link>
        <button className="btn g" onClick={restart}>Start again</button>
      </div>
      <Ad size="s" />
    </>
  );
}
