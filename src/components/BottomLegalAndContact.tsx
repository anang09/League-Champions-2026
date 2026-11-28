import React, { useEffect, useState } from "react";
import {
  ArrowUp,
  Building2,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  Send,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  PRIVACY_POLICY_SECTIONS,
  TERMSFEED_PRIVACY_URL,
} from "../data/uclEditorialData";

interface BottomLegalAndContactProps {
  privacyOpen: boolean;
  onOpenPrivacy: () => void;
  onClosePrivacy: () => void;
}

export const BottomLegalAndContact: React.FC<BottomLegalAndContactProps> = ({
  privacyOpen,
  onOpenPrivacy,
  onClosePrivacy,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderSubject, setSenderSubject] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && privacyOpen) {
        onClosePrivacy();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [privacyOpen, onClosePrivacy]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Abaikan jika clipboard dibatasi
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || "Pesan Pembaca — Trending Global UCL 2026"
    );
    const body = encodeURIComponent(
      `Halo Redaksi Trending Global,\n\nNama: ${
        senderName.trim() || "Pembaca"
      }\n\nPesan:\n${senderMessage.trim()}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setContactSent(true);
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <>
      {/* Dedicated Bottom Section: About Us, Contact Us & Privacy Policy */}
      <section
        id="about-contact"
        className="mt-16 border-t border-slate-200 bg-white py-12 sm:py-16 no-print"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
              Informasi Portal &amp; Redaksi
            </span>
            <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-slate-950">
              About Us, Contact Us &amp; Privacy Policy
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Transparansi layanan media independen <strong>Trending Global</strong> (
              <span className="font-data text-slate-800">trending-global.space</span>), saluran korespondensi resmi redaksi, serta kebijakan perlindungan data pengguna.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CARD 1: ABOUT US */}
            <div
              id="about-us"
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A1740] text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">About Us (Tentang Kami)</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Trending Global</strong> adalah portal berita olahraga digital dan pusat statistik sepak bola Eropa yang berfokus pada liputan komprehensif <strong>Liga Champions UEFA 2026</strong>.
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Kami memadukan jurnalisme data independen dengan integrasi otomatis <em>Football-Data.org API v4</em> untuk menyajikan klasemen 36 klub <em>League Phase</em>, pembaruan skor langsung dalam Waktu Indonesia Barat (WIB), statistik pencetak gol, serta laporan analisis mendalam yang akurat dan mudah diakses pembaca.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Globe className="h-4 w-4 text-blue-700 shrink-0" />
                <span>Domain Resmi: trending-global.space • Indonesia</span>
              </div>
            </div>

            {/* CARD 2: CONTACT US */}
            <div
              id="contact-us"
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Contact Us (Hubungi Kami)
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Untuk pertanyaan redaksi, kerja sama periklanan, koreksi data pertandingan, atau permohonan privasi pengguna, hubungi kami melalui email resmi:
                </p>

                <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/80 p-3 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-data text-xs sm:text-sm font-bold text-blue-800 hover:underline truncate"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-blue-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-blue-100/50 transition cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <form onSubmit={handleContactSubmit} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={senderSubject}
                    onChange={(e) => setSenderSubject(e.target.value)}
                    placeholder="Subjek pesan (mis. Kerja Sama / Koreksi Data)"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    required
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tulis pesan untuk redaksi Trending Global..."
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Kirim Email ke {CONTACT_EMAIL}
                  </button>
                  {contactSent && (
                    <p className="text-[11px] font-semibold text-emerald-700 text-center">
                      Aplikasi email dibuka menuju {CONTACT_EMAIL}.
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* CARD 3: PRIVACY POLICY */}
            <div
              id="privacy-policy"
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Privacy Policy (Kebijakan Privasi)
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Kami menghargai privasi setiap pengunjung <strong>trending-global.space</strong>. Kebijakan Privasi kami menjelaskan secara terperinci pengumpulan <em>Usage Data</em>, penggunaan teknologi <em>Cookies</em> (termasuk mitra periklanan Google AdSense), masa retensi data, hak penghapusan data pengguna, serta kepatuhan hukum yang berlaku.
                </p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  <li>Pembaruan terakhir: 27 November 2026</li>
                  <li>Mencakup 8 bab ketentuan privasi &amp; perlindungan data</li>
                  <li>Kontak privasi resmi: {CONTACT_EMAIL}</li>
                </ul>
              </div>

              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-xs font-bold text-white transition cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-emerald-400" />
                  Baca Isi Lengkap Privacy Policy
                </button>
                <a
                  href={TERMSFEED_PRIVACY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition"
                >
                  <span>Buka Dokumen Resmi TermsFeed</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN SITE FOOTER */}
      <footer className="bg-[#060D24] text-slate-300 border-t border-blue-950 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="font-editorial text-2xl font-bold text-white">
                  Trending <span className="text-blue-400">Global</span>
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                Pusat berita, jadwal, hasil pertandingan otomatis, dan tabel klasemen Liga Champions UEFA 2026 yang didukung integrasi data langsung Football-Data.org API v4.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                <span>Email Redaksi:</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-data font-semibold text-white hover:text-blue-400 underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Menu Utama
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#beranda-ucl" className="hover:text-white transition">
                    Sorotan Utama Liga Champions 2026
                  </a>
                </li>
                <li>
                  <a href="#klasemen-ucl" className="hover:text-white transition">
                    Klasemen 36 Klub League Phase
                  </a>
                </li>
                <li>
                  <a href="#jadwal-hasil" className="hover:text-white transition">
                    Jadwal &amp; Hasil Pertandingan (WIB)
                  </a>
                </li>
                <li>
                  <a href="#top-skor" className="hover:text-white transition">
                    Daftar Top Skor Resmi
                  </a>
                </li>
                <li>
                  <a href="#berita-ucl" className="hover:text-white transition">
                    Analisis &amp; Berita Terkini
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Tentang &amp; Kebijakan Layanan
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#about-us" className="hover:text-white transition">
                    About Us (Tentang Trending Global)
                  </a>
                </li>
                <li>
                  <a href="#contact-us" className="hover:text-white transition">
                    Contact Us ({CONTACT_EMAIL})
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-left text-blue-400 hover:text-blue-300 font-semibold underline cursor-pointer"
                  >
                    Privacy Policy (Kebijakan Privasi Resmi)
                  </button>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Kembali ke Atas
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <span>© 2026 Trending Global (trending-global.space). All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#about-us" className="hover:text-white transition">
                About Us
              </a>
              <span>•</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white transition">
                Contact: {CONTACT_EMAIL}
              </a>
              <span>•</span>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="hover:text-white transition underline cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* FULL PRIVACY POLICY MODAL (EXACT TERMSFEED CONTENT) */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto"
          onClick={onClosePrivacy}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <div
            className="relative my-6 w-full max-w-4xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#07102D] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Official Agreement • trending-global.space
                  </span>
                  <span className="text-xs text-blue-200">Last updated: November 27, 2026</span>
                </div>
                <h2
                  id="privacy-modal-title"
                  className="mt-1.5 font-editorial text-2xl font-bold text-white"
                >
                  Privacy Policy — Trending Global
                </h2>
              </div>
              <button
                type="button"
                onClick={onClosePrivacy}
                className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition cursor-pointer"
                aria-label="Tutup Privacy Policy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Document Body */}
            <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p>
                  This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service (<strong>trending-global.space</strong>) and tells You about Your privacy rights and how the law protects You. We use Your Personal Data to provide and improve the Service.
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/80 text-xs">
                  <span>
                    Official Contact Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-data font-bold text-blue-700 underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </span>
                  <a
                    href={TERMSFEED_PRIVACY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-blue-700 hover:underline"
                  >
                    <span>Lihat Halaman Asli di TermsFeed</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Quick Contents Jump Links */}
              <div className="flex flex-wrap gap-1.5">
                {PRIVACY_POLICY_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition"
                  >
                    {sec.title}
                  </a>
                ))}
              </div>

              {/* All 8 Privacy Policy Sections */}
              <div className="space-y-6">
                {PRIVACY_POLICY_SECTIONS.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="border-t border-slate-100 pt-5 first:border-t-0 first:pt-0"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-slate-950">{sec.title}</h3>
                    <div className="mt-2.5 space-y-2.5">
                      {sec.content.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                    {sec.bullets && (
                      <ul className="mt-3 space-y-1.5 list-disc pl-5 text-slate-600">
                        {sec.bullets.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <a
                href={TERMSFEED_PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline"
              >
                <span>Verifikasi Dokumen Live TermsFeed</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onClosePrivacy}
                className="rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-2 text-xs font-bold text-white transition cursor-pointer"
              >
                Tutup Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
