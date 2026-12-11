// Your Dog's One-Line Yelp Review of Living With You
// A four-star review from floor level: the rating, the complaint,
// and the last bite of chicken that keeps this dog coming back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const stars = "★★★★☆";
const complaint =
  "He eats dinner standing at the counter like a raccoon, calls my begging 'theatre'";
const comeback =
  "then saves me the last bite of chicken every single night. Would live here again.";

const line = `${stars}: ${complaint}, ${comeback}`;

const charCount = [...line].length;
if (charCount < 1 || charCount > 199 || line.includes("\n")) {
  throw new Error(`review must be one line of 1-199 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt does not match the review that was written");
}
console.log(`wrote ${charCount} characters to /output/entry.txt and verified it`);
