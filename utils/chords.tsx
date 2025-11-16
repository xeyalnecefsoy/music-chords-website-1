import React from "react";

// Parse lines with inline chords in square brackets, e.g. "[Am]Sən [G]gəl, mən [F]gələrəm"
// Render each token with chord shown above its word.
export function renderChordedLyrics(line: string) {
  // Split keeping the bracketed chord tokens
  const tokens: Array<{ chord?: string; text: string }> = [];
  let buffer = "";
  let chord: string | undefined;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "[") {
      // flush buffer as plain text token
      if (buffer) {
        tokens.push({ text: buffer });
        buffer = "";
      }
      // read chord until closing bracket
      const end = line.indexOf("]", i + 1);
      if (end !== -1) {
        chord = line.slice(i + 1, end);
        i = end; // jump to closing bracket
      } else {
        buffer += ch; // not a valid chord, keep it
      }
    } else {
      buffer += ch;
    }
  }
  if (buffer) tokens.push({ chord, text: buffer });

  // Further split tokens by spaces to place chords above the first word after chord
  const parts: React.ReactNode[] = [];
  let pendingChord: string | undefined;

  tokens.forEach((t, idx) => {
    let segment = t.text;
    if (typeof segment !== "string" || segment.length === 0) return;

    const words = segment.split(/(\s+)/); // keep spaces
    words.forEach((w, widx) => {
      if (w.trim().length === 0) {
        parts.push(<span key={`${idx}-${widx}-sp`}>{w}</span>);
        return;
      }
      const chordToUse = t.chord ?? pendingChord;
      pendingChord = undefined;
      parts.push(
        <span key={`${idx}-${widx}`} className="chord-stack">
          {chordToUse ? <span className="chord">{normalizeChord(chordToUse)}</span> : null}
          <span className="word">{w}</span>
        </span>
      );
    });
  });

  return <div>{parts}</div>;
}

function normalizeChord(ch: string) {
  return ch.replace(/b/g, "♭").replace(/#/g, "#");
}
