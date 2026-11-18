import type { QuizData } from "@/content/types";
import { ch1 } from "@/content/quiz/ch1";
import { ch2 } from "@/content/quiz/ch2";
import { ch3 } from "@/content/quiz/ch3";
import { ch4 } from "@/content/quiz/ch4";
import { pr1 } from "@/content/quiz/pr1";

export const quizzes: Record<string, QuizData> = { ch1, ch2, ch3, ch4, pr1 };
