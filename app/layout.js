import Link from 'next/link';
import './globals.css';
import Header from '@/components/Header';
import TabBar from '@/components/TabBar';

export const metadata = {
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
            <Link href="/affiliate">Affiliate Disclosure &amp; Terms</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <p>© 2026 Loan Tool · Loan Tool is not a lender. Information and estimates only, not financial advice.</p>
          </footer>
        </div>
        <TabBar />
      </body>
    </html>
  );
}
