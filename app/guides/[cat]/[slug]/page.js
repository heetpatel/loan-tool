import Link from 'next/link';
import { notFound } from 'next/navigation';
import { A, artUrl, cat } from '@/lib/content';
import { Ad, ArticleRow, Crumb, GameBox, Sec } from '@/components/ui';
import { TrackRead } from '@/components/Recent';

export function generateStaticParams() {
  return A.map(a => ({ cat: a.cat, slug: a.id }));
}

const find = (c, s) => A.find(a => a.id === s && a.cat === c);

export async function generateMetadata({ params }) {
  const { cat: c, slug } = await params;
  const a = find(c, slug);
  return a ? { title: a.t, description: a.d } : {};
}

export default async function ArticlePage({ params }) {
  const { cat: cid, slug } = await params;
  const a = find(cid, slug);
  if (!a) notFound();
  const c = cat(a.cat);
  const nx = A[(A.indexOf(a) + 1) % A.length];
  const same = A.filter(x => x.cat === a.cat && x.id !== a.id);
  return (
    <>
      <TrackRead id={a.id} />
      <Ad />
      <Crumb items={[['/', 'Home'], [`/guides/${c.id}`, c.name]]} />
      <h1>{a.t}</h1>
      <div className="meta">{a.min} min read</div>
      <details>
        <summary>In this article</summary>
        <div className="toc">
          {a.s.map((s, j) => <a key={j} href={`#s${j}`}>{s[0]}</a>)}
          <a href="#faq">FAQs</a>
        </div>
      </details>
      <div className="prose">
        <p>{a.d}</p>
        {a.s.map((s, j) => (
          <section key={j}>
            <h2 id={`s${j}`}>{s[0]}</h2>
            <div dangerouslySetInnerHTML={{ __html: s[1] }} />
            {j === 1 ? <Ad /> : null}
          </section>
        ))}
      </div>
      <h2 id="faq">FAQs</h2>
      {a.f.map(q => <details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}
      <div className="note"><b>Disclaimer:</b> For information only. Not financial advice or a guarantee of approval. Terms vary by provider.</div>
      <Link className="next" href={artUrl(nx)}><div><small>Read next</small><b>{nx.t}</b></div><span>›</span></Link>
      <GameBox />
      {same.length ? (
        <Sec label={`More in ${c.name}`}><div className="list">{same.map(x => <ArticleRow key={x.id} a={x} />)}</div></Sec>
      ) : null}
      <Ad size="s" />
    </>
  );
}
