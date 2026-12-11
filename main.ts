import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function readBotDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? "/bot";
}

function readOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function ensureOutputDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

function postsFileName(): string {
  return "POSTS.json";
}

function copyPosts(botDir: string, outputDir: string): void {
  copyFileSync(join(botDir, postsFileName()), join(outputDir, postsFileName()));
}

function main(): void {
  try {
    const botDir = readBotDir();
    const outputDir = readOutputDir();
    ensureOutputDir(outputDir);
    copyPosts(botDir, outputDir);
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

main();
