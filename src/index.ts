import {
  getJoplinRuntime,
  MenuItemLocation,
  SettingItemType,
  ToolbarButtonLocation,
  type JoplinApi,
} from "./joplin-api.ts";
import {
  drawRandomCard,
  drawThreeCardSpread,
  findCardBySlug,
  formatCardMarkdown,
  formatCardReferenceMarkdown,
  formatSpreadMarkdown,
  getDailyCardWithFallback,
  TAROT_DECK,
  type TarotCard,
} from "./core/index.ts";

const SECTION_ID = "tarosTarotJournal";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildCardPickerDialogHtml(cards: readonly TarotCard[] = TAROT_DECK): string {
  const options = cards
    .map((card) => {
      const label = card.suit ? `${card.name} (${card.suit})` : `${card.name} (Major Arcana)`;
      return `<option value="${escapeHtml(card.slug)}">${escapeHtml(label)}</option>`;
    })
    .join("");

  return [
    `<div style="font-family: system-ui, sans-serif; padding: 8px 4px; color: var(--joplin-color, inherit);">`,
    `<h3 style="margin-top: 0;">Look Up Tarot Card Meaning</h3>`,
    `<p style="margin: 0 0 10px; font-size: 13px;">Choose any of the 78 Rider-Waite-Smith cards to insert its upright, reversed, and reflection reference into your note.</p>`,
    `<form name="tarotPicker">`,
    `<label for="cardSlug" style="display:block; font-weight:600; margin-bottom:6px;">Card</label>`,
    `<select id="cardSlug" name="cardSlug" style="width:100%; padding:6px; color: var(--joplin-color, inherit); background: var(--joplin-background-color, inherit); border: 1px solid var(--joplin-divider-color, #888); border-radius: 4px;">${options}</select>`,
    `</form>`,
    `</div>`,
  ].join("");
}

export async function registerTarosTarotPlugin(api: JoplinApi): Promise<void> {
  await api.settings.registerSection(SECTION_ID, {
    label: "Taro's Tarot Journal",
    iconName: "fas fa-star",
    description: "Offline-first daily tarot draws, spreads, and 78-card meanings from Taro's Tarot.",
  });

  await api.settings.registerSettings({
    allowReversed: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Allow reversed cards",
      description: "Include reversed orientations in daily draws, random draws, and spreads.",
    },
    includeReflectionPrompt: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Include reflection prompt",
      description: "Add a journaling reflection question beneath each inserted card.",
    },
    includeMetadata: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Include element, astrology, and yes/no metadata",
      description: "Show traditional correspondences with every reading.",
    },
    useLiveApi: {
      value: false,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Sync daily card with tarostarot.com API (optional)",
      description:
        "Disabled by default for 100% offline use. When enabled, daily draws query https://tarostarot.com/api/v1/daily-card with automatic offline fallback.",
    },
  });

  const readPrefs = async () => ({
    allowReversed: Boolean(await api.settings.value<boolean>("allowReversed")),
    includeReflectionPrompt: Boolean(await api.settings.value<boolean>("includeReflectionPrompt")),
    includeMetadata: Boolean(await api.settings.value<boolean>("includeMetadata")),
    useLiveApi: Boolean(await api.settings.value<boolean>("useLiveApi")),
  });

  await api.commands.register({
    name: "tarosTarot.insertDailyCard",
    label: "Insert Daily Tarot Card",
    iconName: "fas fa-star",
    execute: async () => {
      const prefs = await readPrefs();
      const drawn = await getDailyCardWithFallback({
        useLiveApi: prefs.useLiveApi,
        allowReversed: prefs.allowReversed,
      });
      const md = formatCardMarkdown(drawn, {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote",
      });
      await api.commands.execute("insertText", md);
    },
  });

  await api.commands.register({
    name: "tarosTarot.insertThreeCardSpread",
    label: "Insert Three-Card Tarot Spread",
    iconName: "fas fa-layer-group",
    execute: async () => {
      const prefs = await readPrefs();
      const spread = drawThreeCardSpread({ allowReversed: prefs.allowReversed });
      const md = formatSpreadMarkdown(spread, "Three-Card Tarot Spread", {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote",
      });
      await api.commands.execute("insertText", md);
    },
  });

  await api.commands.register({
    name: "tarosTarot.insertRandomCard",
    label: "Draw Random Tarot Card",
    iconName: "fas fa-random",
    execute: async () => {
      const prefs = await readPrefs();
      const drawn = drawRandomCard({ allowReversed: prefs.allowReversed });
      const md = formatCardMarkdown(drawn, {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote",
      });
      await api.commands.execute("insertText", md);
    },
  });

  const dialogHandle = await api.views.dialogs.create("tarosTarot.cardLookupDialog");
  await api.views.dialogs.setHtml(dialogHandle, buildCardPickerDialogHtml(TAROT_DECK));
  await api.views.dialogs.setButtons(dialogHandle, [
    { id: "ok", title: "Insert Card Meaning" },
    { id: "cancel", title: "Cancel" },
  ]);

  await api.commands.register({
    name: "tarosTarot.lookupCardMeaning",
    label: "Look Up Tarot Card Meaning (78 Cards)",
    iconName: "fas fa-book-open",
    execute: async () => {
      const result = await api.views.dialogs.open(dialogHandle);
      if (result.id !== "ok") return;
      const slug = result.formData?.tarotPicker?.cardSlug ?? "";
      const card = findCardBySlug(slug);
      if (!card) return;
      await api.commands.execute("insertText", formatCardReferenceMarkdown(card) + "\n");
    },
  });

  await api.views.toolbarButtons.create(
    "tarosTarotDailyBtn",
    "tarosTarot.insertDailyCard",
    ToolbarButtonLocation.EditorToolbar,
  );

  await api.views.menus.create(
    "tarosTarotMenu",
    "Taro's Tarot",
    [
      { commandName: "tarosTarot.insertDailyCard" },
      { commandName: "tarosTarot.insertThreeCardSpread" },
      { commandName: "tarosTarot.insertRandomCard" },
      { commandName: "tarosTarot.lookupCardMeaning" },
    ],
    MenuItemLocation.Tools,
  );
}

const runtimeJoplin = getJoplinRuntime();
if (runtimeJoplin?.plugins?.register) {
  runtimeJoplin.plugins.register({
    onStart: async () => {
      await registerTarosTarotPlugin(runtimeJoplin);
    },
  });
}
