# Taro's Tarot Daily Journal (Joplin Plugin)

Insert today's deterministic tarot card, three-card Past/Present/Future spreads, random draws, and complete 78-card Rider-Waite-Smith meanings directly into your Joplin notes.

Works **100% offline by default** with zero telemetry, zero tracking, and zero external requests unless you optionally enable live API sync in plugin settings.

## Features

- **Editor Toolbar Button & Tools Menu:** One-click daily tarot card insertion into the active Markdown note.
- **Three-Card Spread:** Inserts a Past / Present / Future reading with keywords, meanings, correspondences, and reflection prompts.
- **Random Draw:** Draw a fresh card any time.
- **78-Card Meaning Lookup Dialog:** Pick any card from the full Rider-Waite-Smith deck and insert its upright, reversed, yes/no, and astrology reference sheet with a link to [Taro's Tarot](https://tarostarot.com/tarot-card-meanings).

## Privacy & Data

- Bundled 78-card deck from the [Taro's Tarot CC BY 4.0 Open Dataset](https://tarostarot.com/tarot-card-data) (v1.0.3).
- No notes, vault paths, or analytics ever leave Joplin.
- Optional live sync (off by default) calls `https://tarostarot.com/api/v1/daily-card` with a 5-second timeout and automatic offline fallback.

## Uninstall

Remove **Taro's Tarot Daily Journal** anytime via **Joplin → Settings → Plugins**. All previously inserted Markdown readings remain intact in your notes.

## Links & License

- Documentation & REST API: [tarostarot.com/developers](https://tarostarot.com/developers)
- Support: `contact@tarostarot.com`
- License: MIT (code) · CC BY 4.0 (bundled dataset)
