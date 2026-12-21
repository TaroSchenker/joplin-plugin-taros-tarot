import type { DrawnCard, DrawOptions, Orientation, TarotCard } from "./types.ts";
import { drawDailyCard, findCardBySlug, formatUtcDate, isValidIsoDate, TAROT_DECK, TAROS_TAROT_SITE_URL } from "./deck.ts";

const API_DAILY_CARD_URL = `${TAROS_TAROT_SITE_URL}/api/v1/daily-card`;
const DEFAULT_TIMEOUT_MS = 5_000;
const MAX_RESPONSE_BYTES = 32_768;

export type DailyCardTextTransport = (url: string, maxBytes: number, timeoutMs: number) => Promise<string>;

export interface LiveFetchOptions extends DrawOptions {
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  transport?: DailyCardTextTransport;
}

interface RawDailyApiPayload {
  slug?: unknown;
  orientation?: unknown;
  meaning?: unknown;
  date?: unknown;
  keywords?: { upright?: unknown; reversed?: unknown };
}

function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every((item) => typeof item === "string" && item.length <= 120);
}

export async function readBoundedText(response: Response, maxBytes: number): Promise<string> {
  const lengthHeader = response.headers.get("content-length");
  if (lengthHeader) {
    const parsedLength = Number(lengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      throw new Error(`Response exceeded ${maxBytes} byte cap`);
    }
  }

  if (response.body && typeof response.body.getReader === "function") {
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > maxBytes) {
            await reader.cancel().catch(() => {});
            throw new Error(`Response body exceeded ${maxBytes} byte cap`);
          }
          chunks.push(value);
        }
      }
    } finally {
      reader.releaseLock();
    }
    const combined = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      combined.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(combined);
  }

  const buffer = await response.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    throw new Error(`Response body exceeded ${maxBytes} byte cap`);
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(buffer);
}

export function createFetchTransport(fetchFn: typeof fetch): DailyCardTextTransport {
  return async (url: string, maxBytes: number, timeoutMs: number): Promise<string> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        redirect: "error",
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await readBoundedText(response, maxBytes);
    } finally {
      clearTimeout(timer);
    }
  };
}

export function validateLiveDailyPayload(
  raw: unknown,
  fallbackDate: string,
  deck: readonly TarotCard[] = TAROT_DECK,
): DrawnCard | null {
  if (!raw || typeof raw !== "object") return null;
  const payload = raw as RawDailyApiPayload;
  if (typeof payload.slug !== "string") return null;
  const card = findCardBySlug(payload.slug, deck);
  if (!card) return null;

  const orientation: Orientation | null =
    payload.orientation === "upright" || payload.orientation === "reversed"
      ? payload.orientation
      : null;
  if (!orientation) return null;

  const date =
    typeof payload.date === "string" && isValidIsoDate(payload.date) ? payload.date : fallbackDate;

  const rawKeywords = payload.keywords?.[orientation];
  const keywords =
    isStringArray(rawKeywords) && rawKeywords.length > 0
      ? rawKeywords.slice(0, 6)
      : orientation === "reversed"
        ? card.reversedKeywords
        : card.uprightKeywords;

  const meaning =
    typeof payload.meaning === "string" && payload.meaning.trim().length > 0 && payload.meaning.length <= 1000
      ? payload.meaning.trim()
      : orientation === "reversed"
        ? card.reversed
        : card.upright;

  return {
    card,
    position: "Daily card",
    orientation,
    keywords,
    meaning,
    date,
    source: "live-api",
  };
}

/**
 * Optional live daily-card fetch using a caller-supplied text transport (e.g.,
 * Obsidian's requestUrl). Does not reference globalThis.fetch so bundlers can
 * tree-shake raw fetch out completely where platform rules forbid it.
 */
export async function getDailyCardWithTransport(
  options: DrawOptions & { useLiveApi?: boolean; timeoutMs?: number; transport?: DailyCardTextTransport } = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): Promise<DrawnCard> {
  const allowReversed = options.allowReversed !== false;
  const dateString =
    options.dateString && isValidIsoDate(options.dateString)
      ? options.dateString
      : formatUtcDate(new Date());

  if (!options.useLiveApi || typeof options.transport !== "function") {
    return drawDailyCard({ allowReversed, dateString }, deck);
  }

  const url = new URL(API_DAILY_CARD_URL);
  url.searchParams.set("date", dateString);
  url.searchParams.set("allowReversed", String(allowReversed));
  const timeoutMs = Math.min(Math.max(options.timeoutMs ?? DEFAULT_TIMEOUT_MS, 500), 10_000);

  try {
    const text = await options.transport(url.toString(), MAX_RESPONSE_BYTES, timeoutMs);
    if (new TextEncoder().encode(text).byteLength > MAX_RESPONSE_BYTES) {
      return drawDailyCard({ allowReversed, dateString }, deck);
    }
    const parsed: unknown = JSON.parse(text);
    const validated = validateLiveDailyPayload(parsed, dateString, deck);
    return validated ?? drawDailyCard({ allowReversed, dateString }, deck);
  } catch {
    return drawDailyCard({ allowReversed, dateString }, deck);
  }
}

/**
 * Optional live daily-card fetch against https://tarostarot.com/api/v1/daily-card.
 * Strictly bounded (5s timeout, 32 KiB streaming cap, no redirects, fixed host) and
 * automatically falls back to the deterministic offline draw on any error.
 */
export async function getDailyCardWithFallback(
  options: LiveFetchOptions & { useLiveApi?: boolean } = {},
  deck: readonly TarotCard[] = TAROT_DECK,
): Promise<DrawnCard> {
  if (!options.useLiveApi) {
    return drawDailyCard(
      { allowReversed: options.allowReversed, dateString: options.dateString },
      deck,
    );
  }

  const transport =
    options.transport ??
    (typeof (options.fetchImpl ?? globalThis.fetch) === "function"
      ? createFetchTransport(options.fetchImpl ?? globalThis.fetch)
      : undefined);

  return getDailyCardWithTransport(
    {
      allowReversed: options.allowReversed,
      dateString: options.dateString,
      timeoutMs: options.timeoutMs,
      useLiveApi: true,
      transport,
    },
    deck,
  );
}
