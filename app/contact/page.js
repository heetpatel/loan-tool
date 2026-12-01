import Link from 'next/link';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Contact us' };

export default function Contact() {
  return (
    <div className="prose">
      <h1>Contact us</h1>
      <p>Questions, corrections or privacy requests are welcome. {SITE.name} is operated by {SITE.operator} ({SITE.brand}).</p>
      {SITE.email ? (
        <p><b>Email:</b> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      ) : null}
      <p><b>Website:</b> <a href="https://fingameon.com/" rel="noopener">fingameon.com</a></p>
      <h2>Please note</h2>
      <ul>
        <li>We are not a lender and cannot help with a loan application, approval or account at any bank. Contact your bank directly for that.</li>
        <li>Never share passwords, OTPs or card numbers with anyone who claims to be from {SITE.name}.</li>
        <li>To report misuse of our content or links, see our <Link href="/affiliate">Affiliate Disclosure &amp; Terms</Link>.</li>
      </ul>
    </div>
  );
}
