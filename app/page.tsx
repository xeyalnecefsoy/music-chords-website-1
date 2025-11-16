"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import SongList from "@/components/SongList";
import SongView from "@/components/SongView";
import { popularSongs } from "@/lib/songs";
import type { Song } from "@/types/song";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Song | null>(popularSongs[0] ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return popularSongs;
    return popularSongs.filter((s: Song) =>
      [s.title, s.artist].some((v) => v.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <main>
      <Header />
      <section className="container-responsive mt-6 grid gap-6 md:grid-cols-2">
        <div className="card p-5 order-2 md:order-1">
          <h2 className="text-lg font-semibold mb-3">Populyar mahnılar</h2>
          <SearchBar value={query} onChange={setQuery} />
          <SongList
            songs={filtered}
            onSelect={(s: Song) => setSelected(s)}
            selectedId={selected?.id}
          />
        </div>
        <div className="order-1 md:order-2">
          <SongView song={selected} />
        </div>
      </section>
      <footer className="container-responsive mt-8 mb-10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Akord.az — Sadə və rahat akordlar
      </footer>
    </main>
  );
}
