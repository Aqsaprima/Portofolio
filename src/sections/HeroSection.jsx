import { Code2, GraduationCap, Hand, Mail } from 'lucide-react';
import profileImage from '../assets/aqsa-profile.jpg';

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[calc(100vh-74px)] items-center overflow-hidden pt-9 pb-14 lg:pt-14 lg:pb-18"
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute -top-20 -right-15 h-[420px] w-[420px] rounded-full bg-olive-primary/16 opacity-55 blur-[80px]" />
        <div className="absolute -bottom-22 -left-20 h-[320px] w-[320px] rounded-full bg-gold-accent/14 opacity-55 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-4.5 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div className="flex animate-fade-slide-up flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-olive-primary/22 bg-white px-3.75 py-2 text-[0.86rem] font-semibold text-olive-primary shadow-[0_2px_10px_rgba(20,24,16,0.04)]">
            <span
              className="h-2 w-2 rounded-full bg-[#3d8b37] shadow-[0_0_0_4px_rgba(61,139,55,0.16)]"
              aria-hidden="true"
            />
            <Hand
              size={15}
              className="origin-bottom-right animate-wave-tilt text-gold-accent"
              aria-hidden="true"
            />
            <span>Halo, Selamat Datang di Portofolio Saya</span>
          </div>

          <p className="mb-2 font-mono text-[0.9rem] font-medium tracking-wider text-ink-muted uppercase">
            Perkenalkan, saya
          </p>

          <h1 className="mb-4.5 text-[clamp(2.5rem,4.8vw,3.85rem)] leading-[1.08] font-extrabold tracking-[-0.035em] text-ink-primary">
            Aqsa Prima{' '}
            <span className="relative inline-block text-olive-primary">
              Cahya
              <span
                className="absolute right-0 bottom-1 left-0 -z-10 h-2.5 rounded bg-gold-accent/15"
                aria-hidden="true"
              />
            </span>
          </h1>

          <div className="mb-5.5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-[10px] bg-olive-primary px-3.5 py-1.75 text-[0.95rem] font-semibold text-white shadow-lg shadow-olive-primary/22">
              <Code2 size={17} aria-hidden="true" />
              Web Developer
            </span>
            <span className="font-bold text-ink-muted" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-olive-primary/22 bg-sage-tint px-3.5 py-1.75 text-[0.95rem] font-semibold text-olive-hover">
              <GraduationCap size={17} aria-hidden="true" />
              Lulusan UPNVJT
            </span>
          </div>

          <p className="mb-7.5 max-w-[560px] text-[1.06rem] leading-[1.75] text-ink-secondary">
            Senang melihat Anda berkunjung ke ruang digital saya. Saya adalah seorang{' '}
            <strong className="font-semibold text-ink-primary">Web Developer Lulusan UPNVJT</strong>{' '}
            (UPN &ldquo;Veteran&rdquo; Jawa Timur) yang berfokus membangun aplikasi web yang cepat,
            responsif, dan nyaman digunakan. Mari jelajahi karya dan perjalanan saya di sini.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-2.25 rounded-full bg-ink-primary px-6 py-3.25 text-[0.95rem] font-semibold text-white shadow-[0_10px_24px_rgba(20,24,16,0.16)] transition hover:-translate-y-0.5 hover:bg-olive-primary hover:shadow-xl hover:shadow-olive-primary/26"
            >
              <Mail size={17} />
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="flex animate-fade-slide-up-delayed justify-center">
          <div className="group relative flex aspect-4/5 w-full max-w-[340px] items-end justify-center overflow-hidden rounded-[32px] border border-olive-primary/18 bg-linear-to-br from-[#f3f4ed] via-[#e7ece0] to-[#dde4d2] shadow-[0_24px_60px_rgba(42,53,24,0.12)] sm:max-w-[430px]">
            <div className="absolute inset-0 bg-portrait-grid" aria-hidden="true" />
            <div
              className="absolute top-[12%] aspect-square w-[78%] rounded-full border border-dashed border-olive-primary/25 bg-[radial-gradient(circle,rgba(255,255,255,0.75)_0%,rgba(255,255,255,0)_70%)]"
              aria-hidden="true"
            />

            <img
              src={profileImage}
              alt="Foto Aqsa Prima Cahya, Web Developer Lulusan UPNVJT"
              className="relative z-2 h-[94%] w-[96%] object-contain object-bottom mix-blend-multiply contrast-[1.03] saturate-[1.04] transition-transform duration-450 ease-out group-hover:scale-[1.02]"
            />

            <div className="absolute top-3 right-3 z-3 inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/90 px-2.75 py-1.5 text-[0.72rem] font-semibold text-ink-primary shadow-[0_14px_36px_rgba(20,24,16,0.08)] backdrop-blur-md sm:top-4.5 sm:right-4.5 sm:px-3.25 sm:py-2 sm:text-[0.78rem]">
              <span className="h-2 w-2 rounded-full bg-[#3d8b37]" aria-hidden="true" />
              <span>Terbuka untuk Peluang Baru</span>
            </div>

            <div className="absolute right-3 bottom-3 left-3 z-3 flex items-center gap-3 rounded-2xl border border-white/95 bg-white/90 p-2.5 shadow-[0_14px_36px_rgba(20,24,16,0.08)] backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4 sm:p-3.5">
              <div className="shrink-0 rounded-[10px] border-b-2 border-gold-accent bg-olive-primary px-2.5 py-2 font-mono text-xs font-semibold tracking-wider text-white">
                UPNVJT
              </div>
              <div className="flex min-w-0 flex-col">
                <strong className="text-[0.92rem] leading-tight font-bold text-ink-primary">
                  Aqsa Prima Cahya
                </strong>
                <span className="text-[0.78rem] text-ink-muted">Web Developer Lulusan UPNVJT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
