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
      <div className="prose">
        <h2>How EMI is calculated</h2>
        <p>EMI = P × r × (1+r)<sup>n</sup> ÷ ((1+r)<sup>n</sup> − 1), where P is the loan amount, r is the monthly interest rate (yearly rate ÷ 12 ÷ 100) and n is the number of months.</p>
        <p>Example: a loan of ₹5,00,000 at 12% a year for 5 years gives an EMI of about ₹11,122. Over 60 months you repay about ₹6,67,333, so the interest is about ₹1,67,333.</p>
      </div>
      <Ad />
      <div className="prose">
        <h2>How to lower your EMI</h2>
        <ul>
          <li><b>Borrow less:</b> a bigger down payment cuts both EMI and interest.</li>
          <li><b>Choose a longer tenure:</b> the EMI drops, but total interest rises.</li>
          <li><b>Improve your credit score:</b> a better score can get you a lower rate.</li>
          <li><b>Prepay when you can:</b> part-payments reduce the principal; check prepayment charges first.</li>
        </ul>
      </div>
      <div className="note">Results are estimates. Your bank’s fees, rate type and repayment schedule can change the final EMI.</div>
      <Sec label="Related guides"><div className="list">{A.filter(a => a.cat === 'loans').map(a => <ArticleRow key={a.id} a={a} />)}</div></Sec>
      <GameBox />
    </>
  );
}
