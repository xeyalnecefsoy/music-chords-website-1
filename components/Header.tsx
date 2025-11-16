export default function Header() {
  return (
    <header className="border-b border-white/10 bg-black/20 backdrop-blur supports-[backdrop-filter]:bg-black/10">
      <div className="container-responsive py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-brand/20 border border-brand/40 grid place-items-center">
            <span className="text-brand text-lg font-bold">A</span>
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Akord.az</h1>
            <p className="text-xs text-white/60">Gitara akordları və mahnı sözləri</p>
          </div>
        </div>
      </div>
    </header>
  );
}
