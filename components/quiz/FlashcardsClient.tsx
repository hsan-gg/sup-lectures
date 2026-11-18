"use client";

import { useState } from "react";

type Card = { front: string; back: string; frontPlain: string; backPlain: string };

/** Deck de flashcards : on retourne la carte, puis on la classe « je savais » / « à revoir ». */
export function FlashcardsClient({ title, cards }: { title: string; cards: Card[] }) {
  const [order, setOrder] = useState<number[]>(() => cards.map((_, k) => k));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [again, setAgain] = useState<number[]>([]);
  const [known, setKnown] = useState(0);

  const finished = pos >= order.length;
  const card = finished ? null : cards[order[pos]];

  const next = (ok: boolean) => {
    if (!ok) setAgain((a) => [...a, order[pos]]);
    else setKnown((n) => n + 1);
    setFlipped(false);
    setPos((p) => p + 1);
  };

  const restart = (subset?: number[]) => {
    const base = subset && subset.length ? subset : cards.map((_, k) => k);
    // mélange de Fisher-Yates
    const o = base.slice();
    for (let k = o.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1));
      [o[k], o[r]] = [o[r], o[k]];
    }
    setOrder(o);
    setPos(0);
    setAgain([]);
    setKnown(0);
    setFlipped(false);
  };

  return (
    <div className="deck" role="region" aria-label={title}>
      <div className="quiz-head">
        <span className="quiz-title">{title}</span>
        <span className="quiz-count">{finished ? "Fin du paquet" : `${pos + 1} / ${order.length}`}</span>
      </div>
      {card ? (
        <>
          <button
            type="button"
            className={`flashcard${flipped ? " is-flipped" : ""}`}
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? `Réponse : ${card.backPlain}. Cliquer pour revoir la question` : `Question : ${card.frontPlain}. Cliquer pour retourner la carte`}
          >
            <span className="fc-side fc-front" aria-hidden={flipped}>
              <span className="fc-tag">Question</span>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: card.front }} />
            </span>
            <span className="fc-side fc-back" aria-hidden={!flipped}>
              <span className="fc-tag">Réponse</span>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: card.back }} />
            </span>
          </button>
          <div className="quiz-nav">
            {flipped ? (
              <>
                <button type="button" className="btn btn-ghost" onClick={() => next(false)}>
                  À revoir
                </button>
                <button type="button" className="btn" onClick={() => next(true)}>
                  Je savais
                </button>
              </>
            ) : (
              <button type="button" className="btn" onClick={() => setFlipped(true)}>
                Retourner
              </button>
            )}
          </div>
        </>
      ) : (
        <div>
          <p className="quiz-score">
            {known} / {order.length} sues du premier coup.
          </p>
          <div className="quiz-nav">
            {again.length ? (
              <button type="button" className="btn" onClick={() => restart(again)}>
                Revoir les {again.length} cartes manquées
              </button>
            ) : null}
            <button type="button" className="btn btn-ghost" onClick={() => restart()}>
              Tout mélanger et recommencer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
