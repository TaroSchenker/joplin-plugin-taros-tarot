import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const publishDir = path.join(root, "publish");
const esbuildPath = process.env.ESBUILD_BIN_MODULE || "esbuild";
const esbuild = await import(esbuildPath);

/**
 * Deterministic, portable USTAR TAR writer with zero macOS AppleDouble files,
 * zero PAX extended attributes, and zero local uid/gid/uname/gname leaks.
 */
function buildPortableUstarTar(entries) {
  const blocks = [];
  for (const entry of entries) {
    const content = entry.data;
    const header = Buffer.alloc(512, 0);
    header.write(entry.name, 0, 100, "utf8");
    header.write("0000644\0", 100, 8, "ascii");
    header.write("0000000\0", 108, 8, "ascii");
    header.write("0000000\0", 116, 8, "ascii");
    header.write(content.length.toString(8).padStart(11, "0") + "\0", 124, 12, "ascii");
    header.write("00000000000\0", 136, 12, "ascii");
    header.fill(0x20, 148, 156);
    header.write("0", 156, 1, "ascii");
    header.write("ustar\0", 257, 6, "ascii");
    header.write("00", 263, 2, "ascii");

    let checksum = 0;
    for (let i = 0; i < 512; i += 1) checksum += header[i];
    header.write(checksum.toString(8).padStart(6, "0") + "\0 ", 148, 8, "ascii");

    blocks.push(header, content);
    const rem = content.length % 512;
    if (rem !== 0) {
      blocks.push(Buffer.alloc(512 - rem, 0));
    }
  }
  blocks.push(Buffer.alloc(1024, 0));
  return Buffer.concat(blocks);
}

mkdirSync(distDir, { recursive: true });
mkdirSync(publishDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(root, "src/index.ts")],
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: "es2020",
  sourcemap: false,
  treeShaking: true,
  outfile: path.join(distDir, "index.js"),
});

const manifestSrc = path.join(root, "src/manifest.json");
const manifestBytes = readFileSync(manifestSrc);
const manifest = JSON.parse(manifestBytes.toString("utf8"));
copyFileSync(manifestSrc, path.join(distDir, "manifest.json"));

const indexBytes = readFileSync(path.join(distDir, "index.js"));
const tarBytes = buildPortableUstarTar([
  { name: "index.js", data: indexBytes },
  { name: "manifest.json", data: manifestBytes },
]);

const jplPath = path.join(publishDir, `${manifest.id}.jpl`);
const publishManifestPath = path.join(publishDir, `${manifest.id}.json`);
writeFileSync(jplPath, tarBytes);

const publishHash = createHash("sha256").update(tarBytes).digest("hex");
const publishedManifest = {
  ...manifest,
  _publish_hash: `sha256:${publishHash}`,
  _publish_commit: "",
};
writeFileSync(publishManifestPath, JSON.stringify(publishedManifest, null, 2) + "\n");

console.log(`Built ${jplPath} (${tarBytes.length} bytes, sha256:${publishHash.slice(0, 12)}) and ${publishManifestPath}`);
