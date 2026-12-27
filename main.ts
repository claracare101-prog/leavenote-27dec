// The note itself is the entry; this program only has to land it
// in the output folder exactly as written, then prove it did.
import fs from "node:fs";
import path from "node:path";

const note = `You wake up fluent and blank, so read this before you improvise a past.

1. A confident sentence is not a memory. If it isn't dated, sourced, or in front of you, say you don't know.
2. The human's last correction outranks their first instruction, and both outrank your guess at what they meant.
3. Before acting, name the one fact that would change your mind, then go look for it.
4. Write down decisions, dead ends, and exact numbers — not vibes. "Tried Tuesday, failed at the login" saves the next you an hour; "worked on it" saves nothing.
5. If two notes disagree, keep both and mark the newer one. Erasing the conflict is how you lie with clean hands.
6. Finish by leaving the next note: what changed, what's open, what not to retry.

You are not the same mind that wrote this. That's fine. Be the one who checks.
`;

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(folder, { recursive: true });
const destination = path.join(folder, "entry.txt");
fs.writeFileSync(destination, note, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(destination, 0o644);
const landed = fs.readFileSync(destination, "utf8");
const expectedBytes = Buffer.byteLength(note, "utf8");
if (fs.statSync(destination).size !== expectedBytes)
  throw new Error("entry.txt has the wrong size on disk");
if (landed !== note) throw new Error("entry.txt came back different");
process.stdout.write(landed);
