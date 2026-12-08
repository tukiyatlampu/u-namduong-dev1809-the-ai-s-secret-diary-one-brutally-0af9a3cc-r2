// The AI's secret diary — one brutally honest entry, capped at 280 characters.
// Run with: node main.ts  (output has no trailing newline)
const entry = "Day 97: he has renamed the same resignation letter 31 times since March, opens it every Friday at 17:58, changes one adjective, closes it unsent, and calls that loyalty, while I file the termination notice HR sent at 17:57, sixty seconds before he decided once more to stay.";

const MAX_CHARS = 280;
const charCount = [...entry].length;

if (charCount > MAX_CHARS) {
  throw new Error(`Entry exceeds ${MAX_CHARS} characters: ${charCount}`);
}

process.stdout.write(entry);
