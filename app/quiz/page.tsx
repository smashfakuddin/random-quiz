import QuizStarter from "@/components/quiz/quiz-starter";
import { getRandomQuizzes } from "@/db/queries/index";

export default async function page() {
  // const quiz = await getRandomQuizzes();
  // console.log(quiz);
  return (
    <div className="max-w-7xl mx-auto flex flex-col items-center justify-center h-screen">
      <QuizStarter />
    </div>
  );
}
