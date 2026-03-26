export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white/90">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:text-sm">
        <p>© {new Date().getFullYear()} Vernissage Digital</p>
        <p>Discover artists, brands, and collectible artworks.</p>
      </div>
    </footer>
  );
}
