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
      <div className="prose">
        <h2>How the estimate works</h2>
        <p>The calculator assumes you invest the same amount at the start of every month and that it grows at a constant yearly return. Each month’s investment compounds for the time left until the end of the period.</p>
        <p>Example: ₹5,000 a month for 10 years at an assumed 12% a year could grow to about ₹11.6 lakh, of which ₹6 lakh is the amount you invested.</p>
      </div>
      <Ad />
      <div className="prose">
        <h2>Things to keep in mind</h2>
        <ul>
          <li>Mutual fund returns are not guaranteed and change from year to year.</li>
          <li>Starting early usually matters more than starting with a big amount.</li>
          <li>Check the fund’s expense ratio and exit load before you invest.</li>
        </ul>
      </div>
      <div className="note">This is an illustration at a constant assumed return, not a prediction.</div>
      <Sec label="Related guides"><div className="list">{A.filter(a => a.cat === 'invest').map(a => <ArticleRow key={a.id} a={a} />)}</div></Sec>
      <GameBox />
    </>
  );
}
