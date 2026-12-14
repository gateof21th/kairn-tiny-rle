import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input").find((name) => name.endsWith(".in"))!;
const stem = inputName.slice(0, -3);
const rows = readFileSync(`/input/${inputName}`, "utf8").trim().split(/\r?\n/);
const total = Number(rows[0]);
const encoded: string[] = [];

for (const word of rows.slice(1, total + 1).map((row) => row.trim())) {
  let packed = "";
  let runLetter = word[0];
  let runLength = 1;
  for (let pos = 1; pos < word.length; pos++) {
    if (word[pos] === runLetter) {
      runLength++;
    } else {
      packed += runLength + runLetter;
      runLetter = word[pos];
      runLength = 1;
    }
  }
  encoded.push(packed + runLength + runLetter);
}

writeFileSync(`/output/${stem}.out`, encoded.join("\n") + "\n");
