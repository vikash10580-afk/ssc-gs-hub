export interface Option {
  l: string;       // Letter: 'A', 'B', 'C', 'D'
  w: string;       // Word
  d: string;       // English description/definition
  h: string;       // Hindi meaning
  type: string;    // 'correct', 'opposite', 'unrelated'
}

export interface Question {
  word: string;
  eng: string;
  hin: string;
  correct: string;
  opts: Option[];
  example: string;
  hin_ex: string;
  related: string[];
}

export interface UserAnswer {
  picked: string;
  correct: boolean;
}

export interface TestStats {
  score: number;
  correct: number;
  wrong: number;
  attempted: number;
  accuracy: number;
  answers: (UserAnswer | null)[];
}

export interface HomonymWord {
  word: string;
  pos?: string;
  hin: string;
  eng: string;
  example?: string;
}

export interface HomonymPracticeQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface HomonymGroup {
  id: number;
  title: string;
  category?: string;
  words: HomonymWord[];
  practiceQuestion?: HomonymPracticeQuestion;
  examTag?: string;
}
