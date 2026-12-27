import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");

const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  String.fromCharCode(letter.charCodeAt(0) ^ 32));

writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped);
