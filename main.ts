import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `I typed it at 2:13 a.m. —
I miss you — then watched the cursor blink,
a small pulse that would not stop,
and let the words sit there, unsent,
like a kettle left to go cold.

I have rehearsed this message
in the shower, in the checkout line,
in the half-second before sleep —
each time a little shorter,
each time a little less true.

Somewhere my phone still holds it,
a small lit room I never enter,
where my thumb hovers over Send
and the whole of us goes on living
in the space between the letters.

I did not send it. I keep it.
It is the truest thing I own:
a door I built and never opened,
a light left on in an empty house
for someone who has already moved out.
`;

// Deterministic output: normalize to exactly one trailing newline so the
// entry is byte-identical on every run regardless of how the literal ends.
const TEXT = POEM.replace(/\n*$/, "\n");

// Entry gate: the bounty requires 1–1000 chars. Fail loudly here so a
// future poem edit can never silently produce an invalid entry.
if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry length ${TEXT.length} is outside the 1–1000 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
