import { writeFileSync as textBack } from "node:fs";
const mug = ["3:00 PM. This is your mug. I've been empty since the 9 a.m. standup ", "and the coffee machine just asked if we're still together. Refill?"].join("");
textBack("/output/entry.txt", mug);
console.log("mug texted:", mug.length, "chars");
