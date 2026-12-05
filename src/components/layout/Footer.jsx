export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-primary/8 bg-canvas py-8">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center justify-between gap-4 px-4.5 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-sm text-ink-secondary">
          &copy; {year} <strong className="font-semibold text-ink-primary">Aqsa Prima Cahya</strong>{' '}
          &mdash; Web Developer Lulusan UPNVJT.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium">
          <a href="#beranda" className="text-ink-muted transition-colors hover:text-olive-primary">
            Beranda
          </a>
          <a href="#tentang" className="text-ink-muted transition-colors hover:text-olive-primary">
            Tentang
          </a>
          <a href="#proyek" className="text-ink-muted transition-colors hover:text-olive-primary">
            Proyek
          </a>
          <a href="#kontak" className="text-ink-muted transition-colors hover:text-olive-primary">
            Kontak
          </a>
        </div>
      </div>
    </footer>
  );
}
