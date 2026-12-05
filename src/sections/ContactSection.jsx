import { useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import ProtectedContactCard from '../components/ui/ProtectedContactCard';

// Disimpan dalam bentuk kode karakter tergeser (+9) agar tidak muncul sebagai teks mentah di bundle
const CONTACT_OFFSET = 9;
const WA_CHAR_CODES = [57, 65, 62, 63, 61, 63, 61, 60, 60, 59, 60, 64];
const EMAIL_CHAR_CODES = [
  106, 122, 124, 106, 121, 123, 114, 118, 106, 58, 58, 73, 112, 118, 106, 114, 117, 55, 108, 120,
  118,
];

const CONTACT_INFO = {
  location: 'Surabaya, Jawa Timur',
  github: 'https://github.com/Aqsaprima',
  linkedin: 'https://www.linkedin.com/in/aqsaprimacahya/',
  instagram: 'https://www.instagram.com/dream_forest_11/',
};

function decodeCharCodes(codes) {
  return codes.map((code) => String.fromCharCode(code - CONTACT_OFFSET)).join('');
}

function formatWhatsAppDisplay(number) {
  return number.replace(/^(\d{4})(\d{4})(\d{4})$/, '$1-$2-$3');
}

function formatWhatsAppUrl(number) {
  const digits = number.replace(/\D/g, '');
  if (!digits) return '';
  const international = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${international}`;
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [feedback, setFeedback] = useState(null);

  const protectedContacts = [
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      icon: MessageCircle,
      maskedValue: '0856-••••-••••',
      revealLabel: 'Tampilkan Nomor',
      actionLabel: 'Chat WhatsApp',
      copyLabel: 'Salin Nomor',
      decodeValue: () => decodeCharCodes(WA_CHAR_CODES),
      formatDisplay: formatWhatsAppDisplay,
      buildHref: formatWhatsAppUrl,
    },
    {
      key: 'email',
      label: 'Email',
      icon: Mail,
      maskedValue: 'aqsa••••@gmail.com',
      revealLabel: 'Tampilkan Email',
      actionLabel: 'Kirim Email',
      copyLabel: 'Salin Email',
      decodeValue: () => decodeCharCodes(EMAIL_CHAR_CODES),
      buildHref: (email) => `mailto:${email}`,
    },
  ];

  const socialLinks = [
    {
      label: 'GitHub',
      url: CONTACT_INFO.github,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      url: CONTACT_INFO.linkedin,
      icon: Linkedin,
    },
    {
      label: 'Instagram',
      url: CONTACT_INFO.instagram,
      icon: Instagram,
    },
  ];

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const targetEmail = decodeCharCodes(EMAIL_CHAR_CODES);
    const subject = encodeURIComponent(`Pesan Portofolio dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    );

    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setFeedback({
      type: 'success',
      text: 'Aplikasi email Anda sedang dibuka dengan draf pesan yang sudah disiapkan.',
    });
  }

  return (
    <section
      id="kontak"
      className="relative scroll-mt-20 border-t border-ink-primary/8 bg-white/55 py-20 lg:py-26"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4.5 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-olive-primary/22 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-olive-primary uppercase shadow-[0_2px_10px_rgba(20,24,16,0.04)]">
              <span className="h-1.5 w-1.5 rounded-full bg-olive-primary" aria-hidden="true" />
              <span>Kontak</span>
            </div>

            <h2 className="mb-5 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink-primary">
              Mari Terhubung &amp; <span className="text-olive-primary">Berkolaborasi</span>
            </h2>

            <p className="mb-8 text-[1.02rem] leading-[1.75] text-ink-secondary">
              Tertarik berdiskusi mengenai proyek pengembangan web, peluang kerja, atau kolaborasi?
              Jangan ragu untuk menghubungi saya melalui informasi kontak di bawah ini atau kirimkan
              pesan langsung melalui formulir di samping.
            </p>

            <div className="mb-7 space-y-3.5">
              {protectedContacts.map(({ key, ...contactProps }) => (
                <ProtectedContactCard key={key} {...contactProps} />
              ))}

              <div className="flex items-center gap-3.5 rounded-2xl border border-ink-primary/8 bg-white p-4 shadow-[0_4px_18px_rgba(20,24,16,0.03)] transition hover:border-olive-primary/25">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-tint text-olive-primary">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Lokasi
                  </span>
                  <span className="block truncate text-sm font-semibold text-ink-primary">
                    {CONTACT_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                Media Sosial &amp; Tautan
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-ink-primary/12 bg-white px-3.5 py-2 text-xs font-semibold text-ink-primary transition hover:border-olive-primary hover:text-olive-primary"
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{social.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-ink-primary/8 bg-white p-6 shadow-[0_14px_40px_rgba(20,24,16,0.06)] sm:p-8">
            <h3 className="mb-1.5 text-xl font-bold tracking-tight text-ink-primary">
              Kirim Pesan Cepat
            </h3>
            <p className="mb-6 text-sm text-ink-muted">
              Isi formulir berikut untuk memulai percakapan seputar proyek atau kerja sama.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-semibold text-ink-primary"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama Anda"
                  className="w-full rounded-xl border border-ink-primary/14 bg-canvas px-4 py-3 text-sm text-ink-primary transition outline-none placeholder:text-ink-muted/70 focus:border-olive-primary focus:bg-white focus:ring-4 focus:ring-olive-primary/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-semibold text-ink-primary"
                >
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-ink-primary/14 bg-canvas px-4 py-3 text-sm text-ink-primary transition outline-none placeholder:text-ink-muted/70 focus:border-olive-primary focus:bg-white focus:ring-4 focus:ring-olive-primary/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-ink-primary"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ceritakan kebutuhan atau pesan Anda..."
                  className="w-full resize-y rounded-xl border border-ink-primary/14 bg-canvas px-4 py-3 text-sm text-ink-primary transition outline-none placeholder:text-ink-muted/70 focus:border-olive-primary focus:bg-white focus:ring-4 focus:ring-olive-primary/15"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className="rounded-xl border border-olive-primary/25 bg-sage-tint px-4 py-3 text-xs leading-relaxed font-medium text-olive-hover"
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(20,24,16,0.16)] transition hover:-translate-y-0.5 hover:bg-olive-primary hover:shadow-xl hover:shadow-olive-primary/26"
              >
                <Send size={16} aria-hidden="true" />
                <span>Kirim Pesan</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
