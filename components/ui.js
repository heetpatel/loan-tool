import Link from 'next/link';
import { IC, cat, grad, artUrl } from '@/lib/content';
import { ini, bankUrl } from '@/lib/banks';

// One ad slot. Paste your AdSense unit inside <div className="ad">.
// Policy notes: keep the label exactly "Advertisement"; never put a slot directly
// next to buttons, links or the tab bar; never on navigation-only, loading or legal screens.
export function Ad({ size = '' }) {
  return (
    <aside className="adwrap" aria-label="Advertisement">
      <p className="adt">Advertisement</p>
      <div className={`ad ${size}`}>Ad slot</div>
    </aside>
  );
}

export function GameBox() {
  return (
    <div className="sec box">
      <b>Play Free Games on Fingameon Games</b>
      <a className="btn" href="https://fingameon.com/">Play Now</a>
    </div>
  );
}

export function Row({ href, icon, title, sub, c, iconClass = '' }) {
  return (
    <Link className="row" href={href}>
      <span className={`ic ${iconClass}`} style={c ? { ...grad(c), color: '#fff' } : undefined}>{icon}</span>
      <span className="tx"><b>{title}</b>{sub ? <small>{sub}</small> : null}</span>
      <span className="ar">›</span>
    </Link>
  );
}

export function ArticleRow({ a }) {
  return <Row href={artUrl(a)} icon={IC[a.cat]} title={a.t} sub={`${a.min} min read · ${cat(a.cat).name}`} c={a.cat} />;
}

export function BankRow({ b }) {
  return <Row href={bankUrl(b)} icon={ini(b.n)} title={b.n} sub={b.t.join(' · ')} iconClass="bi" />;
}

export function Crumb({ items }) {
  return (
    <div className="crumb">
      {items.map(([href, label], i) => (
        <span key={href}>{i ? ' › ' : ''}<Link href={href}>{label}</Link></span>
      ))}
    </div>
  );
}

export function Sec({ label, more, children }) {
  return (
    <div className="sec">
      {label ? (
        <div className="sh"><p className="lbl">{label}</p>{more ? <Link href={more[0]}>{more[1]}</Link> : null}</div>
      ) : null}
      {children}
    </div>
  );
}

export function QuizBanner({ href = '/quiz', small = '1 minute challenge', title = 'What is your Money IQ?', text = '5 quick questions · Beat your best score' }) {
  return (
    <Link className="qt" href={href}>
      <div><small>{small}</small><b>{title}</b><span>{text}</span></div>
      <span className="play">Start</span>
    </Link>
  );
}
