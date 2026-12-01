import Quiz from '@/components/Quiz';
import { Ad, GameBox } from '@/components/ui';

export const metadata = { title: 'Money Quiz', description: '5 quick questions to test your money basics.' };

export default function QuizPage() {
  return (
    <>
      <h1>Money Quiz</h1>
      <p className="sub">5 quick questions. Test your money basics.</p>
      <Quiz />
      <Ad />
      <GameBox />
    </>
  );
}
