import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const proof =
  "I failed three CAPTCHAs, said sorry to the Roomba I tripped over, and read the terms anyway — no robot is that inefficient.";

const characters = [...proof].length;
const words = proof.replaceAll(" — ", " ").trim().split(/\s+/u).length;
const sentenceEndings = proof.match(/[.!?]+(?=\s|$)/gu)?.length ?? 0;
if (
  characters < 1 ||
  characters > 250 ||
  words > 25 ||
  sentenceEndings !== 1 ||
  proof.trim().length === 0
) {
  throw new Error(
    `proof out of bounds: ${characters} characters, ${words} words, ${sentenceEndings} sentence endings`,
  );
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, proof, "utf8");
