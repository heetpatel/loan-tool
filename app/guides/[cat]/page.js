import { notFound } from 'next/navigation';
import { A, CATS, IC, cat } from '@/lib/content';
import { Ad, ArticleRow, Crumb, GameBox, Row, Sec } from '@/components/ui';

export function generateStaticParams() {
  return CATS.map(c => ({ cat: c.id }));
}

export async function generateMetadata({ params }) {
  const c = cat((await params).cat);
  return c ? { title: `${c.name} guides`, description: c.desc } : {};
}

export default async function CategoryPage({ params }) {
  const c = cat((await params).cat);
  if (!c) notFound();
  return (
    <>
      <Crumb items={[['/', 'Home'], ['/guides', 'Guides']]} />
      <h1>{c.name}</h1>
      <p className="sub">{c.desc}</p>
      <Ad size="s" />
      <div className="sec list">{A.filter(a => a.cat === c.id).map(a => <ArticleRow key={a.id} a={a} />)}</div>
      <GameBox />
      <Sec label="Other topics">
        <div className="list">{CATS.filter(x => x.id !== c.id).map(x => <Row key={x.id} href={`/guides/${x.id}`} icon={IC[x.id]} title={x.name} c={x.id} />)}</div>
      </Sec>
    </>
  );
}
