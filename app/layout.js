import Link from 'next/link';
import './globals.css';
import Header from '@/components/Header';
import TabBar from '@/components/TabBar';
import { SITE } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Loan Tool — Find your loan match', template: '%s | Loan Tool' },
  description: 'Check your loan match, compare popular banks in 6 countries and use free EMI and SIP calculators.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f172a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="col page">{children}</main>
        <div className="col">
          <footer>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact us</Link>
            <Link href="/affiliate">Affiliate Disclosure &amp; Terms</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <p>© 2026 {SITE.name} · Operated by {SITE.operator}. {SITE.name} is not a lender. Information and estimates only, not financial advice.</p>
          </footer>
        </div>
        <TabBar />
      </body>
    </html>
  );
}
