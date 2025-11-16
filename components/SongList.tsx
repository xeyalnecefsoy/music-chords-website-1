"use client";

import type { Song } from "@/types/song";

type Props = {
  songs: Song[];
  onSelect: (song: Song) => void;
  selectedId?: string;
};

export default function SongList({ songs, onSelect, selectedId }: Props) {
  if (songs.length === 0) {
    return (
      <div className="text-sm text-white/60">Nəticə tapılmadı.</div>
    );
  }

  return (
    <ul className="divide-y divide-white/5">
      {songs.map((s) => (
        <li key={s.id}>
          <button
            onClick={() => onSelect(s)}
            className={
              "w-full text-left py-3 px-2 rounded-md hover:bg-white/5 transition " +
              (selectedId === s.id ? "bg-white/10" : "")
            }
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="text-xs text-white/60">{s.artist}</p>
              </div>
              <span className="text-[10px] px-2 py-1 rounded bg-white/10 border border-white/10 text-white/70">
                {s.key}
              </span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
