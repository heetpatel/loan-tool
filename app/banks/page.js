import { BK, CTRY } from '@/lib/banks';
import { BankRow, Sec } from '@/components/ui';

export const metadata = {
  title: 'Banks',
  description: 'Popular banks in India, USA, UK, UAE, Canada and Australia and the loans they commonly offer.',
};

export default function BanksPage() {
  return (
    <>
      <h1>Banks</h1>
      <p className="sub">Popular banks in {CTRY.length} countries. Pick a country to see every bank, the loans they commonly offer and the documents you usually need.</p>
      {CTRY.map(c => (
        <Sec key={c.id} label={c.n} more={[`/banks/${c.id}`, 'View ›']}>
          <div className="list">{BK.filter(b => b.c === c.id).slice(0, 3).map(b => <BankRow key={b.id} b={b} />)}</div>
        </Sec>
      ))}
    </>
  );
}
