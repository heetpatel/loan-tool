import { TOOLS } from '@/lib/content';
import { Ad, GameBox, Row } from '@/components/ui';

export const metadata = { title: 'Calculators', description: 'Free EMI calculator, SIP calculator and money quiz.' };

export default function ToolsPage() {
  return (
    <>
      <h1>Calculators</h1>
      <div className="sec list">{TOOLS.map(t => <Row key={t[0]} href={t[0]} icon={t[1]} title={t[2]} sub={t[3]} />)}</div>
      <Ad />
      <GameBox />
    </>
  );
}
