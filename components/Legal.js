const L = {
  affiliate: ['Affiliate Disclosure & Terms', [
    'This website may contain affiliate and sponsored links. We may earn a commission when you click or apply through them, at no extra cost to you.',
    'Loan Tool is not a lender and does not approve loans. Loan matches and EMI figures are estimates to help you compare options.',
    'Some content and links may be promoted by third-party publishers. We do not fully control how third parties distribute or present content and cannot guarantee their conduct.',
    'Misuse, fraud and spam are prohibited. Access may be blocked without notice. Please report misuse you notice.',
  ]],
  terms: ['Terms of Use', [
    'Content on this website is for general information only and is not financial, legal or tax advice.',
    'We do not guarantee loan approval, rates or returns. Always verify details with the bank or provider before deciding.',
    'Bank names belong to their owners. Loan Tool is not affiliated with any bank listed.',
    'We may update these terms at any time.',
  ]],
  privacy: ['Privacy Policy', [
    'Calculators and the loan match run in your browser; the answers you enter are not sent to us.',
    'We and our advertising partners may use cookies to show and measure ads.',
    'You can control cookies in your browser settings.',
  ]],
};

export const legalTitle = k => L[k][0];

export default function Legal({ k }) {
  const [title, paras] = L[k];
  return (
    <>
      <h1>{title}</h1>
      <div className="prose">{paras.map(p => <p key={p}>{p}</p>)}</div>
      <p className="meta">Last updated: December 2026</p>
    </>
  );
}
