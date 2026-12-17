import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "1) Off the heat now—do not stir or scrape. 2) Spoon only the clean top rice into a wide bowl, leaving the dark bottom and edges behind; fluff gently with a fork, no water. 3) Spread thin 3 minutes to vent the burnt smell, pick out any black bits, then serve warm.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The output directory may already exist or be provided by the harness.
}

writeFileSync("/output/entry.txt", entry, "utf8");
