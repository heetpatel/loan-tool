import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BK, ctry, ini } from '@/lib/banks';
import { Ad, BankRow, Crumb, Sec } from '@/components/ui';

export function generateStaticParams() {
  return BK.map(b => ({ country: b.c, bank: b.id }));
}

const find = (country, bank) => BK.find(b => b.id === bank && b.c === country);

export async function generateMetadata({ params }) {
  const { country, bank } = await params;
  const b = find(country, bank);
  return b ? { title: `${b.n} loans`, description: `${b.n}: loan types commonly offered, documents needed and tips before you apply.` } : {};
}

export default async function BankPage({ params }) {
  const { country, bank } = await params;
  const b = find(country, bank);
  if (!b) notFound();
  const c = ctry(b.c);
  const others = BK.filter(x => x.c === b.c && x.id !== b.id);
  return (
    <>
      <Ad size="s" />
      <Crumb items={[['/banks', 'Banks'], [`/banks/${c.id}`, c.n]]} />
      <div className="bh">
        <span className="ic bi big2">{ini(b.n)}</span>
        <div><h1 style={{ margin: 0 }}>{b.n}</h1><p className="sub" style={{ margin: 0 }}>{c.n}</p></div>
      </div>
      <p className="prose">{b.d}</p>
      <p className="lbl">Loans commonly offered</p>
      <div className="chips2">{b.t.map(x => <span key={x}>{x} loan</span>)}</div>
      <div className="sec btns" style={{ justifyContent: 'stretch' }}>
        <Link className="btn" style={{ flex: 1, whiteSpace: 'nowrap', padding: '0 12px' }} href="/find">Check loan match</Link>
        <a className="btn g" style={{ flex: 1, whiteSpace: 'nowrap', padding: '0 12px' }} href={`https://www.${b.w}/`} rel="noopener">Official site ↗</a>
      </div>
      <Ad />
      <h2>Documents usually needed</h2>
      <div className="prose">
        <ul>{c.docs.map(d => <li key={d}>{d}</li>)}</ul>
        <p>{c.score}</p>
      </div>
      <h2>Before you apply</h2>
      <div className="prose">
        <ul>
          <li>Compare the interest rate, processing fee and total repayment with other banks.</li>
          <li>Use the <Link href="/tools/emi-calculator">EMI calculator</Link> to check the monthly amount fits your budget.</li>
          <li>Apply only on the bank’s official website ({b.w}) or at a branch.</li>
        </ul>
      </div>
      <div className="note">Loan Tool is not affiliated with {b.n}. Products, rates and eligibility change — check the bank’s official site for current details.</div>
      <Sec label={`Other banks in ${c.n}`}>
        <div className="list">{others.map(x => <BankRow key={x.id} b={x} />)}</div>
      </Sec>
    </>
  );
}
