import type { DrawnCard, MarkdownOptions, TarotCard } from "./types.ts";
import { TAROS_TAROT_SITE_URL } from "./deck.ts";

const CARD_URL_PREFIX = `${TAROS_TAROT_SITE_URL}/tarot-cards/`;
const SAFE_CARD_URL_RE = /^https:\/\/tarostarot\.com\/tarot-cards\/[a-z0-9-]+$/;

function sanitizeInline(value: string, maxLen = 500): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, maxLen);
}

export function safeCardUrl(url: string, slug: string): string {
  if (typeof url === "string" && SAFE_CARD_URL_RE.test(url)) {
    return url;
  }
  const cleanSlug = slug.replace(/[^a-z0-9-]/gi, "").toLowerCase();
  return `${CARD_URL_PREFIX}${cleanSlug || "the-fool"}`;
}

export function formatAstrology(card: TarotCard): string {
  const parts: string[] = [];
  if (card.astrology.sign) parts.push(card.astrology.sign);
  if (card.astrology.planet) parts.push(card.astrology.planet);
  if (card.astrology.elemental_dignity) parts.push(card.astrology.elemental_dignity);
  return parts.length > 0 ? parts.join(" · ") : capitalize(card.element);
}

export function capitalize(value: string): string {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatCardMarkdown(drawn: DrawnCard, options: MarkdownOptions = {}): string {
  const {
    includeReflectionPrompt = true,
    includeMetadata = true,
    includeAttributionLink = true,
    calloutStyle = "blockquote",
  } = options;

  const orientationLabel = capitalize(drawn.orientation);
  const title = sanitizeInline(`${drawn.card.name} (${orientationLabel})`, 120);
  const headerSuffix = drawn.date ? ` — ${sanitizeInline(drawn.date, 20)}` : "";
  const keywords = drawn.keywords.map((k) => sanitizeInline(k, 60)).join(", ");
  const meaning = sanitizeInline(drawn.meaning, 600);
  const prompt = sanitizeInline(drawn.card.reflectionPrompt, 300);
  const yesNo = drawn.orientation === "reversed" ? drawn.card.yesNo.reversed : drawn.card.yesNo.upright;
  const link = safeCardUrl(drawn.card.url, drawn.card.slug);

  const lines: string[] = [];
  if (calloutStyle === "obsidian") {
    lines.push(`> [!quote] ${sanitizeInline(drawn.position, 60)}: ${title}${headerSuffix}`);
    lines.push(`> **Keywords:** ${keywords}`);
    lines.push(`> **Meaning:** ${meaning}`);
    if (includeMetadata) {
      const suitPart = drawn.card.suit ? ` · Suit: ${capitalize(drawn.card.suit)}` : "";
      lines.push(
        `> **Element:** ${capitalize(drawn.card.element)}${suitPart} · **Astrology:** ${sanitizeInline(formatAstrology(drawn.card), 80)} · **Yes/No:** ${capitalize(yesNo)}`,
      );
    }
    if (includeReflectionPrompt && prompt) {
      lines.push(`> **Reflection:** ${prompt}`);
    }
    if (includeAttributionLink) {
      lines.push(`> [Full ${sanitizeInline(drawn.card.name, 80)} guide](${link})`);
    }
    return lines.join("\n") + "\n";
  }

  lines.push(`### ${sanitizeInline(drawn.position, 60)}: ${title}${headerSuffix}`);
  lines.push("");
  lines.push(`- **Keywords:** ${keywords}`);
  lines.push(`- **Meaning:** ${meaning}`);
  if (includeMetadata) {
    const suitPart = drawn.card.suit ? ` | **Suit:** ${capitalize(drawn.card.suit)}` : "";
    lines.push(
      `- **Element:** ${capitalize(drawn.card.element)}${suitPart} | **Astrology:** ${sanitizeInline(formatAstrology(drawn.card), 80)} | **Yes/No:** ${capitalize(yesNo)}`,
    );
  }
  if (includeReflectionPrompt && prompt) {
    lines.push(`- **Reflection:** ${prompt}`);
  }
  if (includeAttributionLink) {
    lines.push(`- [Read the full ${sanitizeInline(drawn.card.name, 80)} guide](${link})`);
  }
  return lines.join("\n") + "\n";
}

export function formatSpreadMarkdown(
  cards: readonly DrawnCard[],
  spreadTitle = "Three-Card Tarot Spread",
  options: MarkdownOptions = {},
): string {
  const dateLabel = new Date().toISOString().slice(0, 10);
  const heading = `## ${sanitizeInline(spreadTitle, 100)} (${dateLabel})`;
  const sections = cards.map((drawn) => formatCardMarkdown(drawn, options).trimEnd());
  return `${heading}\n\n${sections.join("\n\n")}\n`;
}

export function formatCardReferenceMarkdown(card: TarotCard): string {
  const link = safeCardUrl(card.url, card.slug);
  const suitLine = card.suit ? ` · ${capitalize(card.suit)}` : "";
  return [
    `# ${sanitizeInline(card.name, 100)}`,
    "",
    `**${capitalize(card.arcana)} Arcana${suitLine}** · Element: ${capitalize(card.element)} · Astrology: ${sanitizeInline(formatAstrology(card), 80)}`,
    "",
    `### Upright`,
    `- **Keywords:** ${card.uprightKeywords.map((k) => sanitizeInline(k, 60)).join(", ")}`,
    `- ${sanitizeInline(card.upright, 600)}`,
    "",
    `### Reversed`,
    `- **Keywords:** ${card.reversedKeywords.map((k) => sanitizeInline(k, 60)).join(", ")}`,
    `- ${sanitizeInline(card.reversed, 600)}`,
    "",
    `### Yes / No`,
    `- Upright: **${capitalize(card.yesNo.upright)}** · Reversed: **${capitalize(card.yesNo.reversed)}**`,
    `- ${sanitizeInline(card.yesNo.summary, 300)}`,
    "",
    `### Reflection Prompt`,
    `> ${sanitizeInline(card.reflectionPrompt, 300)}`,
    "",
    `[Read full ${sanitizeInline(card.name, 80)} guide on Taro's Tarot](${link})`,
  ].join("\n");
}
