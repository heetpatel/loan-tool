import { notFound } from 'next/navigation';
import { BK, CTRY, ctry } from '@/lib/banks';
import { Ad, BankRow, Crumb, QuizBanner } from '@/components/ui';

export function generateStaticParams() {
  return CTRY.map(c => ({ country: c.id }));
}

export async function generateMetadata({ params }) {
  const { country } = await params;
  const c = ctry(country);
  return c ? { title: `Banks in ${c.n}`, description: `Popular banks in ${c.n}, the loans they offer and documents you usually need.` } : {};
}

export default async function CountryPage({ params }) {
  const { country } = await params;
  const c = ctry(country);
  if (!c) notFound();
  return (
    <>
      <Crumb items={[['/', 'Home'], ['/banks', 'Banks']]} />
      <h1>Banks in {c.n}</h1>
      <p className="sub">Loan types each bank commonly offers. Tap a bank for details.</p>
      <div className="sec list">{BK.filter(b => b.c === c.id).map(b => <BankRow key={b.id} b={b} />)}</div>
      <QuizBanner href="/find" small="Not sure which bank?" title="Find your loan match" text="6 quick questions" />
      <h2>Documents usually needed in {c.n}</h2>
      <div className="prose">
        <ul>{c.docs.map(d => <li key={d}>{d}</li>)}</ul>
        <p>{c.score}</p>
      </div>
      <Ad />
      <h2>Tips before you apply in {c.n}</h2>
      <div className="prose">
        <ul>
          <li>Compare at least two or three banks on interest rate, fees and total repayment.</li>
          <li>Check your credit report for errors before you apply.</li>
          <li>Apply only through the bank’s official website, app or branch.</li>
        </ul>
      </div>
    </>
  );
}
