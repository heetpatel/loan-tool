import { A } from '@/lib/content';
import { SipCalc } from '@/components/Calc';
import { Ad, ArticleRow, Crumb, GameBox, Sec } from '@/components/ui';

export const metadata = { title: 'SIP Calculator', description: 'Estimate how a monthly SIP could grow over time.' };

export default function SipPage() {
  return (
    <>
      <Crumb items={[['/', 'Home'], ['/tools', 'Tools']]} />
      <h1>SIP Calculator</h1>
      <p className="sub">See how a monthly SIP could grow.</p>
      <div className="sec"><SipCalc /></div>
      <div className="note">Mutual fund returns are not guaranteed. This uses a constant assumed return.</div>
      <Ad />
      <Sec label="Related guides"><div className="list">{A.filter(a => a.cat === 'invest').map(a => <ArticleRow key={a.id} a={a} />)}</div></Sec>
      <GameBox />
    </>
  );
}
