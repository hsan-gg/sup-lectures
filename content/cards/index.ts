import type { CardDeck } from "@/content/types";
import { ch1 } from "@/content/cards/ch1";
import { ch2 } from "@/content/cards/ch2";
import { ch3 } from "@/content/cards/ch3";
import { ch4 } from "@/content/cards/ch4";
import { pr1 } from "@/content/cards/pr1";

export const decks: Record<string, CardDeck> = { ch1, ch2, ch3, ch4, pr1 };
