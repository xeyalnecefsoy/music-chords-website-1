"use client";

import type { Song } from "@/types/song";
import { renderChordedLyrics } from "@/utils/chords";

export default function SongView({ song }: { song: Song | null }) {
  if (!song) {
    return (
      <div className="card p-6">
        <p className="text-sm text-white/70">Mahnı seçin.</p>
      </div>
    );
  }

  return (
    <article className="card p-6">
      <header className="mb-4">
        <h2 className="text-2xl font-semibold leading-tight">{song.title}</h2>
        <p className="text-white/70">{song.artist} • Tonallıq: {song.key}</p>
      </header>
      <section className="prose prose-invert max-w-none">
        {song.sections.map((sec, idx) => (
          <section key={idx} className="mb-6">
            {sec.name ? (
              <h3 className="text-sm uppercase tracking-wider text-white/60 mb-1">{sec.name}</h3>
            ) : null}
            <div className="space-y-1 font-mono">
              {sec.lines.map((line, i) => (
                <div key={i}>{renderChordedLyrics(line)}</div>
              ))}
            </div>
          </section>
        ))}
      </section>
    </article>
  );
}
