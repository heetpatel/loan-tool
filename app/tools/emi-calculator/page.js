import { A } from '@/lib/content';
import { EmiCalc } from '@/components/Calc';
import { Ad, ArticleRow, Crumb, GameBox, Sec } from '@/components/ui';

export const metadata = { title: 'EMI Calculator', description: 'Calculate your monthly loan EMI, total interest and total repayment.' };

export default function EmiPage() {
  return (
    <>
      <Crumb items={[['/', 'Home'], ['/tools', 'Tools']]} />
      <h1>EMI Calculator</h1>
      <p className="sub">Slide to see your EMI and total cost.</p>
      <div className="sec"><EmiCalc /></div>
      <Ad />
      <details>
        <summary>How is EMI calculated?</summary>
        <p>EMI = P × r × (1+r)ⁿ ÷ ((1+r)ⁿ − 1). P = loan amount, r = monthly rate, n = months. Results are estimates.</p>
      </details>
      <Sec label="Related guides"><div className="list">{A.filter(a => a.cat === 'loans').map(a => <ArticleRow key={a.id} a={a} />)}</div></Sec>
      <GameBox />
    </>
  );
}
