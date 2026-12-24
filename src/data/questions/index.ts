import questionBank from "./question-bank.json";

export type GameMode = "pattern" | "problem" | "debug";
export type Question = {
  id: string;
  mode: GameMode;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  language: "cpp";
  prompt: string;
  code: string;
  answer: string;
  acceptedAnswers?: string[];
  expectedFix?: string;
  acceptedFixes?: string[];
  explanation: string;
  hint: string;
  tags: string[];
  company?: string;
  sourceUrl?: string;
  sourceNote?: string;
};

export const questions: Question[] = questionBank as Question[];
