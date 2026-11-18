"use client";

import { useEffect, useState } from "react";

export type RenderedQuestion = {
  kind: string;
  q: string;
  choices: string[];
  /** texte brut des choix, pour le nom accessible des boutons */
  choicesPlain: string[];
  answer: number;
  explain: string;
  diagnostics?: string[];
};

const LETTERS = "ABCDEFGH";

function saveBest(id: string, score: number) {
  try {
    const k = `supcom:quiz:${id}`;
    const prev = Number(window.localStorage.getItem(k) ?? "0");
    if (score > prev) window.localStorage.setItem(k, String(score));
  } catch {
    /* rien */
  }
}

function readBest(id: string): number | null {
  try {
    const v = window.localStorage.getItem(`supcom:quiz:${id}`);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

export function QuizClient({ id, title, questions }: { id: string; title: string; questions: RenderedQuestion[] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const [best, setBest] = useState<number | null>(null);
  const done = i >= questions.length;
  const score = picked.reduce<number>((s, p, k) => s + (p === questions[k].answer ? 1 : 0), 0);

  useEffect(() => setBest(readBest(id)), [id]);
  useEffect(() => {
    if (done) {
      saveBest(id, score);
      setBest(readBest(id));
    }
  }, [done, id, score]);

  const restart = () => {
    setPicked(questions.map(() => null));
    setI(0);
  };

  if (done) {
    return (
      <div className="quiz" role="region" aria-label={title}>
        <div className="quiz-head">
          <span className="quiz-title">{title}</span>
          <span className="quiz-count">Terminé</span>
        </div>
        <p className="quiz-score">
          Score : <b>{score}</b> / {questions.length}
          {best !== null ? <span className="muted"> · meilleur score : {best}</span> : null}
        </p>
        <p className="muted">
          {score === questions.length
            ? "Parfait. Refais ce quiz dans quelques jours pour ancrer le chapitre."
            : "Relis les explications des questions manquées, puis recommence demain : l'espacement fait le travail."}
        </p>
        <ul className="quiz-recap">
          {questions.map((q, k) => (
            <li key={k} className={picked[k] === q.answer ? "ok" : "ko"}>
              <button type="button" className="linklike" onClick={() => setI(k)}>
                Q{k + 1}
              </button>{" "}
              {picked[k] === q.answer ? "juste" : "à revoir"}
            </li>
          ))}
        </ul>
        <button type="button" className="btn" onClick={restart}>
          Recommencer
        </button>
      </div>
    );
  }

  const q = questions[i];
  const p = picked[i];
  const answered = p !== null;
  const right = p === q.answer;

  return (
    <div className="quiz" role="region" aria-label={title}>
      <div className="quiz-head">
        <span className="quiz-title">{title}</span>
        <span className="quiz-count">
          {i + 1} / {questions.length}
        </span>
      </div>
      <div className="quiz-bar" aria-hidden="true">
        <span style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <p className={`quiz-kind kind-${q.kind.normalize("NFD").replace(/[̀-ͯ]/g, "")}`}>{q.kind}</p>
      <div className="quiz-q" dangerouslySetInnerHTML={{ __html: q.q }} />
      <div className="quiz-choices" role="group" aria-label="Choix">
        {q.choices.map((c, k) => {
          const state = !answered ? "" : k === q.answer ? " is-right" : k === p ? " is-wrong" : " is-dim";
          return (
            <button
              key={k}
              type="button"
              className={`choice${state}`}
              aria-pressed={p === k}
              disabled={answered}
              onClick={() =>
                setPicked((prev) => {
                  const n = prev.slice();
                  n[i] = k;
                  return n;
                })
              }
            >
              <span className="choice-letter" aria-hidden="true">
                {LETTERS[k]}
              </span>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: c }} />
              <span className="sr-only">{`Réponse ${LETTERS[k]} : ${q.choicesPlain[k]}`}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {answered ? (
          <div className={`quiz-fb ${right ? "ok" : "ko"}`}>
            <p className="quiz-verdict">{right ? "Juste." : `Non : la bonne réponse est ${LETTERS[q.answer]}.`}</p>
            {!right && q.diagnostics && p !== null && q.diagnostics[p] ? (
              <p className="quiz-diag" dangerouslySetInnerHTML={{ __html: q.diagnostics[p] }} />
            ) : null}
            <div dangerouslySetInnerHTML={{ __html: q.explain }} />
          </div>
        ) : null}
      </div>
      <div className="quiz-nav">
        <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          Précédente
        </button>
        <button type="button" className="btn" disabled={!answered} onClick={() => setI(i + 1)}>
          {i + 1 === questions.length ? "Voir le score" : "Suivante"}
        </button>
      </div>
    </div>
  );
}
