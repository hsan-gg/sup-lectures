import type { QuizData } from "@/content/types";
import { ch1 } from "@/content/quiz/ch1";
import { ch2 } from "@/content/quiz/ch2";
import { ch3 } from "@/content/quiz/ch3";
import { ch4 } from "@/content/quiz/ch4";
import { pr1 } from "@/content/quiz/pr1";
import { pr2 } from "@/content/quiz/pr2";
import { pr3 } from "@/content/quiz/pr3";
import { pr4 } from "@/content/quiz/pr4";
import { pr5 } from "@/content/quiz/pr5";
import { cisco } from "@/content/quiz/cisco";
import { ciscoPrep } from "@/content/quiz/ciscoprep";
import { circuitsQuiz } from "@/content/quiz/circuits";
import { ip1 } from "@/content/quiz/ip1";
import { ip2 } from "@/content/quiz/ip2";
import { ip3 } from "@/content/quiz/ip3";
import { ip4 } from "@/content/quiz/ip4";

export const quizzes: Record<string, QuizData> = { ch1, ch2, ch3, ch4, pr1, pr2, pr3, pr4, pr5, ip1, ip2, ip3, ip4, ...cisco, ...ciscoPrep, ...circuitsQuiz };
