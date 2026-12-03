import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I asked an AI to write my wedding vows. It said 'I do' — then asked for a subscription to keep loving me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf-8");
