import Link from 'next/link';
import { A, CATS, IC, TOOLS, artUrl, cat, grad } from '@/lib/content';
import { BK, CTRY } from '@/lib/banks';
import { Ad, QuizBanner, Sec } from '@/components/ui';
import { EmiCalc } from '@/components/Calc';
import { ContinueReading, TipOfDay } from '@/components/Recent';

export default function Home() {
  return (
    <>
      <section className="hi" style={{ marginTop: 18 }}>
        <p className="hey">Personal · Home · Car · Business loans</p>
        <h1>Take a quiz and check loan info in 60 seconds</h1>
        <p className="hs2">Answer 6 quick questions to see an estimated EMI, your likely loan fit and banks in your country.</p>
        <Link className="cta" href="/find">Check all loan info <span>›</span></Link>
      </section>

      <div className="tiles">
        {CATS.map(c => (
          <Link key={c.id} className="tile" href={`/guides/${c.id}`} style={grad(c.id)}>
            <span className="ti">{IC[c.id]}</span>
            <b>{c.name}</b>
            <small>{A.filter(a => a.cat === c.id).length} guides ›</small>
          </Link>
        ))}
      </div>

      <div className="intro">
        <h2>How Loan Tool helps you</h2>
        <p>Before you apply for a loan, it helps to know three things: how much the EMI will be, whether it fits your income, and which banks offer the loan you need. Loan Tool puts these in one place with free calculators, plain-language guides and a directory of {BK.length} popular banks across {CTRY.length} countries.</p>
        <p>We are not a lender and we never ask for documents. Everything here is general information to help you compare options before you speak to a bank.</p>
      </div>

      <Ad />

      <ContinueReading />

      <Sec label="Explore banks by country" more={['/banks', 'All banks ›']}>
        <div className="cg">
          {CTRY.map(c => (
            <Link key={c.id} href={`/banks/${c.id}`}><b>{c.n}</b><small>{BK.filter(b => b.c === c.id).length} banks</small></Link>
          ))}
        </div>
      </Sec>

      <Sec label="Quick EMI check" more={['/tools/emi-calculator', 'Full calculator ›']}>
        <EmiCalc />
      </Sec>

      <div className="intro">
        <h2>What is a good EMI?</h2>
        <p>A common rule of thumb is to keep all your EMIs together under about 40% of your monthly take-home income. A longer tenure lowers the EMI but raises the total interest, so compare the total payable, not just the monthly amount.</p>
      </div>

      <Ad size="s" />

      <Sec label="Trending guides" more={['/guides', 'See all ›']}>
        <div className="hs">
          {A.map(a => (
            <Link key={a.id} className="hc" href={artUrl(a)}>
              <span className="hb" style={grad(a.cat)}>{IC[a.cat]}</span>
              <small>{cat(a.cat).name} · {a.min} min</small>
              <b>{a.t}</b>
              <span className="go">Read now ›</span>
            </Link>
          ))}
        </div>
      </Sec>

      <TipOfDay />
      <QuizBanner />

      <Sec label="Free tools">
        <div className="tl">
          <Link href={TOOLS[0][0]} style={grad('loans')}><b>EMI</b><small>Calculator</small></Link>
          <Link href={TOOLS[1][0]} style={grad('invest')}><b>SIP</b><small>Calculator</small></Link>
          <Link href={TOOLS[2][0]} style={grad('insure')}><b>Quiz</b><small>Money IQ</small></Link>
        </div>
      </Sec>
    </>
  );
}
