import { mkdirSync, writeFileSync } from "node:fs";

// One bleary-breath review: at 6:12 the slap is an apology, and the
// cracked blue clock's forgiveness nine minutes later saves the shift.
const review =
  "★★★★★ At 6:12 my cracked blue alarm shrieks, I slap snooze like an apology, and nine minutes later it forgives me and saves my shift.";

if (review.length < 1 || review.length > 140) {
  throw new Error(`review must be 1-140 characters, got ${review.length}`);
}

let outputDir = "/output";
try {
  mkdirSync(outputDir, { recursive: true });
} catch {
  outputDir = "out";
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(`${outputDir}/entry.txt`, review, "utf8");
console.log(review);
console.log(`(${review.length} characters -> ${outputDir}/entry.txt)`);
