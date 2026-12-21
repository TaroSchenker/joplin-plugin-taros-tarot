export type Arcana = "major" | "minor";
export type Suit = "wands" | "cups" | "swords" | "pentacles";
export type Element = "fire" | "water" | "air" | "earth";
export type Orientation = "upright" | "reversed";
export type YesNoAnswer = "yes" | "no" | "maybe";

export interface CardAstrology {
  planet: string | null;
  sign: string | null;
  decan: 1 | 2 | 3 | null;
  dates: string | null;
  elemental_dignity: string | null;
}

export interface TarotCard {
  slug: string;
  name: string;
  number: number;
  arcana: Arcana;
  suit: Suit | null;
  rank: string | null;
  element: Element;
  uprightKeywords: string[];
  reversedKeywords: string[];
  upright: string;
  reversed: string;
  yesNo: {
    upright: YesNoAnswer;
    reversed: YesNoAnswer;
    summary: string;
  };
  astrology: CardAstrology;
  reflectionPrompt: string;
  image: string;
  url: string;
}

export interface TarotDataset {
  version: string;
  updated: string;
  source: string;
  license: string;
  attribution: string;
  imagesNote: string;
  cards: TarotCard[];
}

export interface DrawnCard {
  card: TarotCard;
  position: string;
  orientation: Orientation;
  keywords: string[];
  meaning: string;
  date: string | null;
  source: "offline" | "live-api";
}

export interface DrawOptions {
  allowReversed?: boolean;
  dateString?: string;
}

export interface MarkdownOptions {
  includeReflectionPrompt?: boolean;
  includeMetadata?: boolean;
  includeAttributionLink?: boolean;
  calloutStyle?: "obsidian" | "blockquote";
}
