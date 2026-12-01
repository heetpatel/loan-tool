import Quiz from '@/components/Quiz';
import { Ad, GameBox } from '@/components/ui';

export const metadata = { title: 'Money Quiz', description: '5 quick questions to test your money basics.' };

export default function QuizPage() {
  return (
    <>
      <h1>Money Quiz</h1>
      <p className="sub">5 quick questions. Test your money basics.</p>
      <Quiz />
      <div className="intro">
        <h2>Why money basics matter</h2>
        <p>Small habits — paying bills on time, keeping card use low and saving an emergency fund — decide the loan rates you are offered later. Each answer above explains the idea behind it, and our guides go deeper on every topic.</p>
      </div>
      <Ad />
      <GameBox />
    </>
  );
}
