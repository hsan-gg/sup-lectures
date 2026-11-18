import { decks } from "@/content/cards";
import { plainText, tex } from "@/lib/tex";
import { FlashcardsClient } from "@/components/quiz/FlashcardsClient";

export function Flashcards({ id }: { id: string }) {
  const deck = decks[id];
  if (!deck) return <p className="lacune-inline">Deck « {id} » introuvable.</p>;
  const cards = deck.cards.map((c) => ({ front: tex(c.front), back: tex(c.back), frontPlain: plainText(c.front), backPlain: plainText(c.back) }));
  return <FlashcardsClient title={deck.title} cards={cards} />;
}
