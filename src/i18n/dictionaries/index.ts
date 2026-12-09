import type { Locale } from "../config";
import { am } from "./am";
import { en, type Dictionary } from "./en";
import { ti } from "./ti";

const dictionaries: Record<Locale, Dictionary> = { en, am, ti };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
