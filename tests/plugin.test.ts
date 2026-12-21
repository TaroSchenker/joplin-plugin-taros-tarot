import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { buildCardPickerDialogHtml, registerTarosTarotPlugin } from "../src/index.ts";
import type { JoplinApi } from "../src/joplin-api.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

function parseUstarEntries(buf: Buffer): Array<{ name: string; size: number; uname: string; gname: string; typeflag: string }> {
  const entries: Array<{ name: string; size: number; uname: string; gname: string; typeflag: string }> = [];
  let offset = 0;
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    if (header.every((b) => b === 0)) break;
    const name = header.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
    const sizeOctal = header.subarray(124, 136).toString("ascii").replace(/\0.*$/, "").trim();
    const size = parseInt(sizeOctal || "0", 8);
    const typeflag = header.subarray(156, 157).toString("ascii");
    const uname = header.subarray(265, 297).toString("utf8").replace(/\0.*$/, "");
    const gname = header.subarray(297, 329).toString("utf8").replace(/\0.*$/, "");
    entries.push({ name, size, uname, gname, typeflag });
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  return entries;
}

describe("joplin-taros-tarot", () => {
  it("registers settings, 4 commands, toolbar button, menu, and inserts valid daily card Markdown", async () => {
    const commands = new Map<string, () => Promise<void>>();
    const inserted: string[] = [];
    const toolbarBtns: string[] = [];
    const menus: string[] = [];

    const mockApi: JoplinApi = {
      plugins: { register: () => {} },
      settings: {
        registerSection: async () => {},
        registerSettings: async () => {},
        value: async (key: string) => (key === "useLiveApi" ? false : true) as never,
      },
      commands: {
        register: async (cmd) => {
          commands.set(cmd.name, cmd.execute);
        },
        execute: async (name, text) => {
          if (name === "insertText" && typeof text === "string") inserted.push(text);
        },
      },
      views: {
        toolbarButtons: {
          create: async (id) => {
            toolbarBtns.push(id);
          },
        },
        menus: {
          create: async (id) => {
            menus.push(id);
          },
        },
        dialogs: {
          create: async () => "dlg-1",
          setHtml: async () => {},
          setButtons: async () => {},
          open: async () => ({
            id: "ok",
            formData: { tarotPicker: { cardSlug: "the-fool" } },
          }),
        },
      },
    };

    await registerTarosTarotPlugin(mockApi);
    assert.deepEqual([...commands.keys()].sort(), [
      "tarosTarot.insertDailyCard",
      "tarosTarot.insertRandomCard",
      "tarosTarot.insertThreeCardSpread",
      "tarosTarot.lookupCardMeaning",
    ]);
    assert.deepEqual(toolbarBtns, ["tarosTarotDailyBtn"]);
    assert.deepEqual(menus, ["tarosTarotMenu"]);

    await commands.get("tarosTarot.insertDailyCard")!();
    await commands.get("tarosTarot.insertThreeCardSpread")!();
    await commands.get("tarosTarot.lookupCardMeaning")!();

    assert.equal(inserted.length, 3);
    assert.ok(inserted[0].includes("### Daily card:"));
    assert.ok(inserted[1].includes("## Three-Card Tarot Spread"));
    assert.ok(inserted[2].includes("# The Fool"));
  });

  it("renders all 78 cards safely and builds a clean, portable .jpl USTAR archive with matching hash", async () => {
    const html = buildCardPickerDialogHtml();
    assert.equal((html.match(/<option /g) ?? []).length, 78);
    assert.ok(!html.includes("<script"));

    const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
    const manifest = JSON.parse(readFileSync(path.join(root, "src/manifest.json"), "utf8"));
    const jplPath = path.join(root, "publish/com.tarostarot.daily-tarot.jpl");
    const pubJsonPath = path.join(root, "publish/com.tarostarot.daily-tarot.json");
    assert.ok(pkg.keywords.includes("joplin-plugin"));
    assert.equal(pkg.homepage, "https://tarostarot.com/developers");
    assert.equal(manifest.homepage_url, "https://tarostarot.com/developers");
    assert.ok(existsSync(jplPath));
    assert.ok(existsSync(pubJsonPath));

    const tarBuf = readFileSync(jplPath);
    const entries = parseUstarEntries(tarBuf);
    assert.deepEqual(
      entries.map((e) => e.name),
      ["index.js", "manifest.json"],
    );
    for (const entry of entries) {
      assert.equal(entry.uname, "", "TAR must not leak local username");
      assert.equal(entry.gname, "", "TAR must not leak local group");
      assert.equal(entry.typeflag, "0", "TAR must contain only regular files (no PAX xattrs)");
    }

    const pubManifest = JSON.parse(readFileSync(pubJsonPath, "utf8"));
    const expectedHash = `sha256:${createHash("sha256").update(tarBuf).digest("hex")}`;
    assert.equal(pubManifest._publish_hash, expectedHash);

    // Execute compiled dist/index.js in an isolated VM simulating Joplin host
    const bundleSrc = readFileSync(path.join(root, "dist/index.js"), "utf8");
    let registeredOnStart: (() => Promise<void>) | null = null;
    const vmCommands = new Map<string, () => Promise<void>>();
    const vmInserted: string[] = [];
    const sandbox = {
      module: { exports: {} },
      exports: {},
      TextEncoder,
      TextDecoder,
      URL,
      joplin: {
        plugins: {
          register: ({ onStart }: { onStart: () => Promise<void> }) => {
            registeredOnStart = onStart;
          },
        },
        settings: {
          registerSection: async () => {},
          registerSettings: async () => {},
          value: async (k: string) => k !== "useLiveApi",
        },
        commands: {
          register: async (c: { name: string; execute: () => Promise<void> }) => {
            vmCommands.set(c.name, c.execute);
          },
          execute: async (name: string, text: string) => {
            if (name === "insertText") vmInserted.push(text);
          },
        },
        views: {
          toolbarButtons: { create: async () => {} },
          menus: { create: async () => {} },
          dialogs: {
            create: async () => "dlg-vm",
            setHtml: async () => {},
            setButtons: async () => {},
            open: async () => ({ id: "ok", formData: { tarotPicker: { cardSlug: "the-star" } } }),
          },
        },
      },
    };
    vm.runInNewContext(bundleSrc, sandbox);
    assert.ok(registeredOnStart, "compiled dist/index.js must register plugin with global joplin");
    await (registeredOnStart as () => Promise<void>)();
    await vmCommands.get("tarosTarot.insertDailyCard")!();
    await vmCommands.get("tarosTarot.lookupCardMeaning")!();
    assert.equal(vmInserted.length, 2);
    assert.ok(vmInserted[1].includes("# The Star"));
  });
});
