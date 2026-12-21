import type { DrawnCard, DrawOptions, Orientation, Suit, TarotCard, TarotDataset } from "./types.ts";
import rawDataset from "./cards-data.json" with { type: "json" };

export const TAROT_DATASET = rawDataset as TarotDataset;
export const TAROT_DECK: readonly TarotCard[] = TAROT_DATASET.cards;
export const TAROS_TAROT_SITE_URL = "https://tarostarot.com";
export const TAROS_TAROT_DOCS_URL = "https://tarostarot.com/developers";

/**
 * Deterministic 53-bit hash matching tarostarot.com's daily draw seed so offline
 * draws agree with https://tarostarot.com/api/v1/daily-card for the same UTC date.
 */
export function cyrb53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatUtcDate(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function getDailyIndex(length: number, dateString: string, salt = ""): number {
  if (length <= 0) return 0;
  const seed = cyrb53(dateString + salt);
  const rng = mulberry32(seed);
  return Math.floor(rng() * length);
}

function toDrawnCard(
  card: TarotCard,
  position: string,
  orientation: Orientation,
  date: string | null,
  source: "offline" | "live-api" = "offline",
): DrawnCard {
  const isReversed = orientation === "reversed";
  return {
    card,
    position,
    orientation,
    keywords: isReversed ? card.reversedKeywords : card.uprightKeywords,
    meaning: isReversed ? card.reversed : card.upright,
    date,
    source,
  };
}

export function drawDailyCard(
  options: DrawOptions = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): DrawnCard {
  if (deck.length === 0) {
    throw new Error("Tarot deck cannot be empty");
  }
  const allowReversed = options.allowReversed !== false;
  const dateString =
    options.dateString && isValidIsoDate(options.dateString)
      ? options.dateString
      : formatUtcDate(new Date());

  const index = getDailyIndex(deck.length, dateString, "tarot");
  const card = deck[index];
  const reversed = allowReversed && getDailyIndex(2, dateString, "tarot-reversed") === 1;
  return toDrawnCard(card, "Daily card", reversed ? "reversed" : "upright", dateString, "offline");
}

export function drawRandomSpread(
  positions: readonly string[],
  options: { allowReversed?: boolean; rng?: () => number } = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): DrawnCard[] {
  if (deck.length === 0) {
    throw new Error("Tarot deck cannot be empty");
  }
  const count = Math.min(positions.length, deck.length);
  const allowReversed = options.allowReversed !== false;
  const rng = options.rng ?? Math.random;
  const pool = [...deck];

  const drawn: DrawnCard[] = [];
  for (let i = 0; i < count; i += 1) {
    const idx = Math.min(pool.length - 1, Math.max(0, Math.floor(rng() * pool.length)));
    const [card] = pool.splice(idx, 1);
    const reversed = allowReversed && rng() < 0.5;
    drawn.push(toDrawnCard(card, positions[i], reversed ? "reversed" : "upright", null, "offline"));
  }
  return drawn;
}

export function drawRandomCard(
  options: { allowReversed?: boolean; rng?: () => number } = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): DrawnCard {
  return drawRandomSpread(["Drawn card"], options, deck)[0];
}

export function drawThreeCardSpread(
  options: { allowReversed?: boolean; rng?: () => number } = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): DrawnCard[] {
  return drawRandomSpread(["Past", "Present", "Future"], options, deck);
}

export function findCardBySlug(
  slug: string,
  deck: readonly TarotCard[] = TAROT_DECK,
): TarotCard | undefined {
  const normalized = slug.trim().toLowerCase();
  return deck.find((c) => c.slug === normalized);
}

export interface SearchFilter {
  query?: string;
  arcana?: "all" | "major" | "minor";
  suit?: "all" | Suit;
}

export function searchCards(
  filter: string | SearchFilter,
  deck: readonly TarotCard[] = TAROT_DECK,
): TarotCard[] {
  const opts: SearchFilter = typeof filter === "string" ? { query: filter } : filter;
  const q = (opts.query ?? "").trim().toLowerCase().slice(0, 120);

  return deck.filter((card) => {
    if (opts.arcana && opts.arcana !== "all" && card.arcana !== opts.arcana) return false;
    if (opts.suit && opts.suit !== "all" && card.suit !== opts.suit) return false;
    if (!q) return true;

    const haystack = [
      card.name,
      card.slug,
      card.arcana,
      card.suit ?? "",
      card.element,
      card.astrology.sign ?? "",
      card.astrology.planet ?? "",
      ...card.uprightKeywords,
      ...card.reversedKeywords,
    ]
      .join(" ")
      .toLowerCase();

    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}
