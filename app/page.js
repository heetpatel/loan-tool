import Link from 'next/link';
import { A, CATS, IC, TOOLS, artUrl, cat, grad } from '@/lib/content';
import { BK, CTRY } from '@/lib/banks';
import { Ad, QuizBanner, Sec } from '@/components/ui';
import { EmiCalc } from '@/components/Calc';
import { ContinueReading, TipOfDay } from '@/components/Recent';
import SearchButton from '@/components/SearchButton';

export default function Home() {
  return (
    <>
      <Ad />
      <section className="hi">
        <p className="hey">Personal · Home · Car · Business loans</p>
        <h1>Find your loan match in 60 seconds</h1>
        <p className="hs2">Answer 6 quick questions. See your chances, estimated EMI and banks that fit you.</p>
        <Link className="cta" href="/find">Check my loan match <span>›</span></Link>
        <div className="trust"><span>✓ Free</span><span>✓ No documents</span><span>✓ {BK.length} banks, {CTRY.length} countries</span></div>
      </section>
      <SearchButton />

      <div className="tiles">
        {CATS.map(c => (
          <Link key={c.id} className="tile" href={`/guides/${c.id}`} style={grad(c.id)}>
            <span className="ti">{IC[c.id]}</span>
            <b>{c.name}</b>
            <small>{A.filter(a => a.cat === c.id).length} guides ›</small>
          </Link>
        ))}
      </div>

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
      <Ad size="s" />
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
