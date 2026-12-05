import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#beranda');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-primary/8 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] w-full max-w-[1180px] items-center justify-between gap-6 px-4.5 sm:px-6">
        <a
          href="#beranda"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight"
          aria-label="Beranda Aqsa Prima Cahya"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-olive-primary font-mono text-xs font-medium tracking-wider text-white shadow-md shadow-olive-primary/25">
            APC
          </span>
          <span>
            Aqsa<span className="text-gold-accent">.</span>
          </span>
        </a>

        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute top-[74px] right-0 left-0 flex-col items-stretch gap-2 border-b border-ink-primary/8 bg-canvas/98 px-5 pt-4 pb-5.5 shadow-[0_14px_36px_rgba(20,24,16,0.08)] md:static md:flex md:flex-row md:items-center md:border-b-0 md:bg-transparent md:p-0 md:shadow-none`}
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMenuOpen(false);
                }}
                className={`rounded-xl px-3.5 py-3 text-[0.935rem] font-medium transition-colors md:rounded-full md:py-2 ${
                  isActive
                    ? 'bg-olive-primary/10 text-olive-primary'
                    : 'text-ink-secondary hover:bg-olive-primary/10 hover:text-olive-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="#kontak"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink-primary px-4.5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-olive-primary md:hidden"
          >
            Mari Terhubung <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#kontak"
            className="hidden items-center gap-1.5 rounded-full bg-ink-primary px-4.5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-olive-primary md:inline-flex"
          >
            Mari Terhubung <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-ink-primary/8 bg-white text-ink-primary md:hidden"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
