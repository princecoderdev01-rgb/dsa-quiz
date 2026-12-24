import pattern001 from "./pattern-001.json";
import problem001 from "./problem-001.json";
import debug001 from "./debug-001.json";

export type GameMode = "pattern" | "problem" | "debug";
export type Question = {
  id: string; mode: GameMode; title: string; difficulty: "Easy" | "Medium" | "Hard";
  topic: string; language: "cpp"; prompt: string; code: string; options: string[];
  answer: string; acceptedAnswers?: string[]; expectedFix?: string; explanation: string; hint: string; tags: string[];
};

export const questions: Question[] = [pattern001, problem001, debug001] as Question[];