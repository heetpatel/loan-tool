import Link from 'next/link';
import { SITE } from '@/lib/site';
import { A } from '@/lib/content';
import { BK, CTRY } from '@/lib/banks';

export const metadata = { title: 'About us', description: `Who runs ${SITE.name}, what it does and how it is funded.` };

export default function About() {
  return (
    <div className="prose">
      <h1>About {SITE.name}</h1>
      <p>{SITE.name} is a free, phone-first site that helps people understand loans before they apply. It is run by {SITE.operator}, the team behind {SITE.brand}.</p>
      <h2>What you will find here</h2>
      <ul>
        <li>A quick loan match that estimates your EMI and shows banks in your country</li>
        <li>A directory of {BK.length} popular banks across {CTRY.length} countries</li>
        <li>{A.length} plain-language guides on loans, credit cards, investing and insurance</li>
        <li>Free EMI and SIP calculators and a money quiz</li>
      </ul>
      <h2>What we are not</h2>
      <p>We are not a bank, lender, broker or financial adviser. We do not collect documents, approve loans or charge any fee. For current rates and eligibility, always check the bank’s official website.</p>
      <h2>How the site is funded</h2>
      <p>The site is free because it shows advertisements, clearly labelled “Advertisement”, and may contain affiliate links. Ads never change our content. Read our <Link href="/affiliate">Affiliate Disclosure</Link>.</p>
      <h2>How we keep information accurate</h2>
      <p>Guides are written to explain general rules that apply across banks rather than rates that change daily. Bank pages link to each bank’s official site, and we review content regularly. If you spot an error, please <Link href="/contact">tell us</Link>.</p>
    </div>
  );
}
