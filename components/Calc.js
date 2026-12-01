'use client';
import { useState } from 'react';

const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

function Field({ id, label, min, max, step, value, onChange, show }) {
  return (
    <div className="fld">
      <div className="h"><label htmlFor={id}>{label}</label><b>{show}</b></div>
      <input type="range" id={id} min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} />
    </div>
  );
}

export function EmiCalc() {
  const [p, setP] = useState(500000);
  const [r, setR] = useState(12);
  const [n, setN] = useState(5);
  const R = r / 1200, N = n * 12;
  const emi = R ? (p * R * (1 + R) ** N) / ((1 + R) ** N - 1) : p / N;
  const total = emi * N;
  return (
    <div className="calc">
      <div className="out">Monthly EMI</div>
      <div className="big">{inr(emi)}</div>
      <Field id="e-p" label="Loan amount" min={50000} max={5000000} step={10000} value={p} onChange={setP} show={inr(p)} />
      <Field id="e-r" label="Interest rate (% / year)" min={5} max={30} step={0.5} value={r} onChange={setR} show={r + '%'} />
      <Field id="e-n" label="Tenure (years)" min={1} max={30} step={1} value={n} onChange={setN} show={n + (n > 1 ? ' yrs' : ' yr')} />
      <div className="bar"><i style={{ width: (p / total) * 100 + '%' }} /></div>
      <div className="kv">
        <div><small>Principal</small><b>{inr(p)}</b></div>
        <div><small>Interest</small><b>{inr(total - p)}</b></div>
        <div><small>Total</small><b>{inr(total)}</b></div>
      </div>
    </div>
  );
}

export function SipCalc() {
  const [p, setP] = useState(5000);
  const [r, setR] = useState(12);
  const [n, setN] = useState(10);
  const i = r / 1200, N = n * 12, inv = p * N;
  const fv = i ? p * (((1 + i) ** N - 1) / i) * (1 + i) : inv;
  return (
    <div className="calc">
      <div className="out">Estimated value</div>
      <div className="big">{inr(fv)}</div>
      <Field id="s-p" label="Monthly investment" min={500} max={100000} step={500} value={p} onChange={setP} show={inr(p)} />
      <Field id="s-r" label="Expected return (% / year)" min={1} max={20} step={0.5} value={r} onChange={setR} show={r + '%'} />
      <Field id="s-n" label="Time period (years)" min={1} max={40} step={1} value={n} onChange={setN} show={n + (n > 1 ? ' yrs' : ' yr')} />
      <div className="bar"><i style={{ width: (fv ? (inv / fv) * 100 : 0) + '%' }} /></div>
      <div className="kv">
        <div><small>Invested</small><b>{inr(inv)}</b></div>
        <div><small>Gains</small><b>{inr(fv - inv)}</b></div>
        <div><small>Total</small><b>{inr(fv)}</b></div>
      </div>
    </div>
  );
}
