import ProjectCard from '../components/ui/ProjectCard';
import projectGudang from '../assets/project-gudang.jpg';
import projectPesantren from '../assets/project-pesantren.jpg';
import projectRushaModi from '../assets/project-rusha-modi.jpg';
import projectSkyTicket from '../assets/project-skyticket.jpg';
import projectSoufy from '../assets/project-soufy.jpg';

const PROJECTS = [
  {
    id: 'website-rusha-modi',
    category: 'Klien • Frontend',
    image: projectRushaModi,
    title: 'Website Rusha Modi',
    description:
      'Pengembangan website profil untuk klien Rusha Modi guna mendukung publikasi diri dan karya secara online. Dalam proyek ini, saya berkolaborasi dengan senior developer dengan menangani pengembangan sisi frontend.',
    projectUrl: 'https://rushamodi.dreamhosters.com/',
  },
  {
    id: 'website-skyticket',
    category: 'Studi Independen • Frontend',
    image: projectSkyTicket,
    title: 'SkyTicket — Website Ticketing Pesawat Terbang',
    description:
      'Tugas akhir Studi Independen yang dikerjakan bersama tim frontend dan backend. Saya berperan di tim frontend bersama 3 rekan untuk membangun antarmuka pengguna dan mengintegrasikannya dengan API backend.',
    projectUrl: 'https://skyticket-frontend.vercel.app/',
    githubLinks: [
      { label: 'GitHub FE', url: 'https://github.com/Aqsaprima/skyticket-fe' },
      { label: 'GitHub BE', url: 'https://github.com/SkyTicket/skyticket-backend' },
    ],
  },
  {
    id: 'inventori-gudang',
    category: 'Magang • MERN',
    image: projectGudang,
    title: 'Website Manajemen Gudang',
    description:
      'Website manajemen inventaris untuk mencatat alur barang masuk dan keluar di PT Anugerah Prima Manunggal guna mempermudah proses audit stok di akhir bulan. Dikembangkan menggunakan arsitektur MERN.',
    projectUrl: 'https://pkl-frontend-peach.vercel.app/',
    githubLinks: [
      { label: 'GitHub FE', url: 'https://github.com/Aqsaprima/pkl-frontend' },
      { label: 'GitHub BE', url: 'https://github.com/Aqsaprima/pkl-backend' },
    ],
  },
  {
    id: 'website-soufy',
    category: 'Sertifikasi BNSP • MERN',
    image: projectSoufy,
    title: 'Website Soufy — E-Commerce Headset & Earphone',
    description:
      'Website e-commerce untuk penjualan headset dan earphone yang dilengkapi simulasi pembayaran terintegrasi Midtrans. Dikembangkan menggunakan arsitektur MERN.',
    projectUrl: 'https://soufy-fe.vercel.app/',
    githubLinks: [
      { label: 'GitHub FE', url: 'https://github.com/Aqsaprima/SoufyFE' },
      { label: 'GitHub BE', url: 'https://github.com/Aqsaprima/SoufyBE' },
    ],
  },
  {
    id: 'website-manajemen-pesantren',
    category: 'Skripsi • MERN',
    image: projectPesantren,
    title: 'Website Manajemen Pesantren',
    description:
      'Website Manajemen Pesantren dibuat untuk Pondok Pesantren Modern Ash-Sholihin Surabaya guna meningkatkan publikasi pondok pesantren serta membantu pencatatan aktivitas keseharian. Dibangun menggunakan arsitektur MERN dengan SDLC Agile Kanban dan dilengkapi sistem cerdas untuk membantu menentukan santri terbaik.',
    projectUrl: 'https://ponpes-as-sholihin.vercel.app/',
    githubLinks: [
      { label: 'GitHub FE', url: 'https://github.com/Aqsaprima/FE-ponpes' },
      { label: 'GitHub BE', url: 'https://github.com/Aqsaprima/BE-ponpes' },
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="proyek"
      className="relative scroll-mt-20 border-t border-ink-primary/8 bg-canvas py-20 lg:py-26"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4.5 sm:px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-olive-primary/22 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-olive-primary uppercase shadow-[0_2px_10px_rgba(20,24,16,0.04)]">
              <span className="h-1.5 w-1.5 rounded-full bg-olive-primary" aria-hidden="true" />
              <span>Proyek</span>
            </div>

            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink-primary">
              Karya &amp; Proyek <span className="text-olive-primary">Pilihan</span>
            </h2>
          </div>

          <p className="max-w-[460px] text-[0.98rem] leading-relaxed text-ink-secondary">
            Beberapa proyek pengembangan web yang pernah saya kerjakan, mulai dari proyek klien
            hingga pengembangan aplikasi fullstack.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
