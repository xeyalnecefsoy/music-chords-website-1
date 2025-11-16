"use client";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-white/70 mb-1">Mahnı və ya ifaçı axtarın</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Məs: Qara Qarayev — Sevgi"
        className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand/60 focus:border-brand/50 placeholder:text-white/40"
      />
    </div>
  );
}
