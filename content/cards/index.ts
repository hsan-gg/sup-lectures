import type { CardDeck } from "@/content/types";
import { ch1 } from "@/content/cards/ch1";
import { ch2 } from "@/content/cards/ch2";
import { ch3 } from "@/content/cards/ch3";
import { ch4 } from "@/content/cards/ch4";
import { pr1 } from "@/content/cards/pr1";
import { pr2 } from "@/content/cards/pr2";
import { pr3 } from "@/content/cards/pr3";
import { pr4 } from "@/content/cards/pr4";
import { pr5 } from "@/content/cards/pr5";
import { circuitsCards } from "@/content/cards/circuits";
import { antennesCards } from "@/content/cards/antennes";
import { soCards } from "@/content/cards/so";
import { ip1 } from "@/content/cards/ip1";
import { ip2 } from "@/content/cards/ip2";
import { ip3 } from "@/content/cards/ip3";
import { ip4 } from "@/content/cards/ip4";

export const decks: Record<string, CardDeck> = { ch1, ch2, ch3, ch4, pr1, pr2, pr3, pr4, pr5, ip1, ip2, ip3, ip4, ...circuitsCards, ...antennesCards, ...soCards };
