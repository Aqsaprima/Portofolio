import { Award, Briefcase, Code2, GraduationCap, Layers } from 'lucide-react';
import JourneyCard from '../components/ui/JourneyCard';

const JOURNEY_ITEMS = [
  {
    step: '01',
    category: 'Magang',
    icon: Briefcase,
    period: 'April 2021 - Juli 2021',
    title: 'Web Developer (Magang)',
    organization: 'PT Global Bersama Utama',
    description:
      'Membantu pembuatan website menggunakan WordPress dengan berfokus pada pengembangan tampilan antarmuka website, sementara seorang senior programmer berfokus menangani sisi backend.',
    tags: ['WordPress', 'Frontend UI', 'Kolaborasi Tim'],
  },
  {
    step: '02',
    category: 'Studi Independen',
    icon: Code2,
    period: 'September - Desember 2024',
    title: 'FullStack Web Development - With AI Literacy & Global Certification Class',
    organization: 'Binar Academy',
    description:
      'Mengikuti pembelajaran intensif untuk menjadi Fullstack Developer menggunakan React, Express, Node.js, dan PostgreSQL, serta mempelajari Git, API, dan SDLC untuk kolaborasi tim. Menyelesaikan tugas akhir berupa website ticketing pesawat bersama tim frontend dan backend.',
    tags: ['React', 'Express', 'Node.js', 'PostgreSQL', 'Git & API', 'SDLC'],
  },
  {
    step: '03',
    category: 'Magang',
    icon: Layers,
    period: 'Februari - Mei 2025',
    title: 'Fullstack Developer (Magang)',
    organization: 'PT Anugerah Prima Manunggal',
    description:
      'Menjalani magang sebagai Fullstack Developer bersama 2 rekan kuliah untuk membangun website pencatatan barang masuk dan barang keluar gudang. Website dikembangkan menggunakan arsitektur MERN dan berhasil mendukung proses pencatatan keluar-masuk barang.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'MERN Stack'],
  },
  {
    step: '04',
    category: 'Sertifikasi',
    icon: Award,
    period: 'Desember 2025',
    title: 'Sertifikasi BNSP Junior Web Programmer',
    organization: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    description:
      'Mengikuti uji sertifikasi kompetensi Junior Web Programmer dengan membangun website e-commerce headset dan earphone menggunakan arsitektur MERN yang terintegrasi dengan Midtrans untuk simulasi pembayaran.',
    tags: ['MERN Stack', 'Midtrans', 'E-Commerce', 'BNSP'],
  },
  {
    step: '05',
    category: 'Skripsi',
    icon: GraduationCap,
    period: 'Januari - Juli 2026',
    title: 'Pengembangan Website Menggunakan Arsitektur MERN',
    organization: 'Tugas Akhir / Skripsi — UPNVJT',
    description:
      'Menyelesaikan perkuliahan melalui pengerjaan skripsi membangun website pondok pesantren yang terintegrasi dengan otomatisasi pemilihan santri terbaik untuk digitalisasi proses dan perluasan publikasi. Dikembangkan dengan arsitektur MERN yang interaktif dan skalabel menggunakan metode SDLC Agile Kanban agar responsif terhadap perubahan kebutuhan stakeholder dan tetap fokus pada satu tugas dalam satu waktu.',
    tags: ['MERN Stack', 'Agile Kanban', 'Otomatisasi', 'Sistem Informasi'],
  },
];

const CORE_STACK = [
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'WordPress',
  'REST API & Git',
  'Midtrans',
  'Agile Kanban',
];

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-20 border-t border-ink-primary/8 bg-white/55 py-20 lg:py-26"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4.5 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-olive-primary/22 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-olive-primary uppercase shadow-[0_2px_10px_rgba(20,24,16,0.04)]">
              <span className="h-1.5 w-1.5 rounded-full bg-olive-primary" aria-hidden="true" />
              <span>Tentang Saya</span>
            </div>

            <h2 className="mb-5 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink-primary">
              Perjalanan Bertumbuh sebagai <span className="text-olive-primary">Web Developer</span>
            </h2>

            <p className="mb-6 text-[1.02rem] leading-[1.75] text-ink-secondary">
              Berawal dari pengalaman magang membuat tampilan website dengan WordPress pada tahun
              2021, ketertarikan saya pada pengembangan web terus berkembang hingga mendalami{' '}
              <strong className="font-semibold text-ink-primary">Fullstack Web Development</strong>,
              terselesaikannya proyek industri bersama tim, sertifikasi resmi BNSP, serta skripsi
              berbasis arsitektur MERN.
            </p>

            <div className="rounded-2xl border border-olive-primary/18 bg-sage-tint/65 p-5">
              <p className="mb-3 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                Teknologi &amp; Metode yang Dipelajari
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-olive-primary/15 bg-white px-2.5 py-1 text-xs font-semibold text-olive-hover"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-9">
            <div
              className="absolute top-3 bottom-3 left-2.5 w-0.5 rounded-full bg-linear-to-b from-olive-primary/45 via-olive-primary/25 to-gold-accent/40 sm:left-3.5"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {JOURNEY_ITEMS.map((item) => (
                <JourneyCard key={item.step} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
