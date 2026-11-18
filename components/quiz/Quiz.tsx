import { quizzes } from "@/content/quiz";
import { plainText, tex } from "@/lib/tex";
import { QuizClient, type RenderedQuestion } from "@/components/quiz/QuizClient";

/** Quiz de chapitre : les formules sont rendues au build, l'interaction côté client. */
export function Quiz({ id }: { id: string }) {
  const data = quizzes[id];
  if (!data) return <p className="lacune-inline">Quiz « {id} » introuvable.</p>;
  const questions: RenderedQuestion[] = data.questions.map((q) => ({
    kind: q.kind,
    q: tex(q.q),
    choices: q.choices.map(tex),
    choicesPlain: q.choices.map(plainText),
    answer: q.answer,
    explain: tex(q.explain),
    diagnostics: q.diagnostics?.map(tex),
  }));
  return <QuizClient id={id} title={data.title} questions={questions} />;
}
