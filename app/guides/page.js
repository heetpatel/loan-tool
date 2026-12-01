import { A, CATS, IC } from '@/lib/content';
import { Ad, GameBox, Row } from '@/components/ui';

export const metadata = { title: 'Guides', description: 'Simple guides on loans, credit cards, investing and insurance.' };

export default function GuidesPage() {
  return (
    <>
      <h1>Guides</h1>
      <p className="sub">Pick a topic to see all its guides.</p>
      <div className="sec list">
        {CATS.map(c => <Row key={c.id} href={`/guides/${c.id}`} icon={IC[c.id]} title={c.name} sub={`${A.filter(a => a.cat === c.id).length} guides · ${c.desc}`} c={c.id} />)}
      </div>
      <Ad />
      <GameBox />
    </>
  );
}
