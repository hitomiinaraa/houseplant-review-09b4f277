import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have survived three holidays, two repottings and one motivational speech. The speech was the worst part.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// The plant has spoken, and it kept the receipt.
