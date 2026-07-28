export interface PhrasalMeaning {
  meaningEng: string;
  meaningHin: string;
  example: string;
}

export interface PhrasalVerb {
  verb: string;
  phrase: string;
  meanings: PhrasalMeaning[];
}

import { PHRASAL_VERBS_PART1 } from "./phrasalVerbsPart1";
import { PHRASAL_VERBS_PART2 } from "./phrasalVerbsPart2";
import { PHRASAL_VERBS_PART3 } from "./phrasalVerbsPart3";
import { PHRASAL_VERBS_PART4 } from "./phrasalVerbsPart4";
import { PHRASAL_VERBS_PART5 } from "./phrasalVerbsPart5";

export const PHRASAL_VERBS: PhrasalVerb[] = [
  ...PHRASAL_VERBS_PART1,
  ...PHRASAL_VERBS_PART2,
  ...PHRASAL_VERBS_PART3,
  ...PHRASAL_VERBS_PART4,
  ...PHRASAL_VERBS_PART5
];
