// Your Dog's One-Line Yelp Review of Living With You
// A four-star review from floor level: the rating, the complaint,
// and the last bite of chicken that keeps this dog coming back.

import { mkdirSync, writeFileSync } from "node:fs";

const stars = "★★★★☆";
const complaint =
  "He eats dinner standing at the counter like a raccoon, calls my begging 'theatre'";
const comeback =
  "then saves me the last bite of chicken every single night. Would live here again.";

const line = `${stars}: ${complaint}, ${comeback}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${[...line].length} characters to /output/entry.txt`);
