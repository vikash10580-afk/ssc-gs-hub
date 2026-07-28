import { HOMONYMS_PART_1 } from "./homonymsPart1";
import { HOMONYMS_PART_2 } from "./homonymsPart2";
import { HomonymGroup } from "../types";

export const ALL_HOMONYMS: HomonymGroup[] = [
  ...HOMONYMS_PART_1,
  ...HOMONYMS_PART_2
];
