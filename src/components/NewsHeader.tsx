import React, { useEffect, useState } from "react";
import {
  Bookmark,
  Menu,
  Radio,
  Search,
  ShieldCheck,
  Trophy,
  Type,
  X,
} from "lucide-react";
import { UCL_TICKER_ITEMS, UclArticle } from "../data/uclEditorialData";

interface NewsHeaderProps {
  fontScale: "sm" | "md" | "lg";
  onChangeFontScale: (scale: "sm" | "md" | "lg") => void;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  articles: UclArticle[];
  onOpenArticle: (article: UclArticle) => void;
  onOpenPrivacy: () => void;
}

const NAV_LINKS = [
  { label: "Klasemen 36 Klub", href: "#klasemen-ucl" },
  { label: "Jadwal & Skor", href: "#jadwal-hasil" },
  { label: "Top Skor", href: "#top-skor" },
  { label: "Berita & Analisis", href: "#berita-ucl" },
  { label: "About & Contact", href: "#about-contact" },
];

export const NewsHeader: React.FC<NewsHeaderProps> = ({
  fontScale,
  onChangeFontScale,
  bookmarked,
  onToggleBookmark,
  articles,
  onOpenArticle,
  onOpenPrivacy,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = searchTerm.trim()
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : articles;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 no-print">
      {/* Reading Progress Bar */}
      <div className="h-1 w-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#0A1740] via-[#2563EB] to-[#F59E0B] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Live UEFA Champions League Ticker */}
      <div className="bg-[#060D24] text-slate-200 text-xs border-b border-blue-950 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center h-8 gap-3">
          <span className="inline-flex items-center gap-1.5 shrink-0 rounded bg-blue-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
            <Radio className="h-3 w-3 animate-pulse" />
            UCL 2026 LIVE
          </span>
          <div className="overflow-hidden flex-1 relative">
            <div className="animate-ticker items-center gap-8">
              {[...UCL_TICKER_ITEMS, ...UCL_TICKER_ITEMS].map((item, idx) => (
                <a
                  key={`${item.text}-${idx}`}
                  href="#klasemen-ucl"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-slate-300 hover:text-white transition"
                >
                  <span className="font-data text-[10px] font-bold text-amber-400">
                    [{item.label}]
                  </span>
                  <span className="font-medium">{item.text}</span>
                </a>
              ))}
            </div>
          </div>
          <span className="hidden lg:inline-block shrink-0 font-data text-[11px] text-blue-300/80">
            Powered by Football-Data.org API
          </span>
        </div>
      </div>

      {/* Main Masthead */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Buka menu navigasi"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <a href="#beranda-ucl" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A1740] text-white shadow-xs group-hover:bg-blue-700 transition">
                <Trophy className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                    Trending <span className="text-blue-700">Global</span>
                  </span>
                  <span className="hidden sm:inline-block rounded bg-blue-50 border border-blue-200 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                    CHAMPIONS LEAGUE 2026
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 -mt-0.5 hidden sm:block">
                  Klasemen Otomatis, Jadwal WIB &amp; Berita Sepak Bola Eropa
                </p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi Utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-blue-700 transition"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-blue-700 transition cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Privacy Policy
            </button>
          </nav>

          {/* Reader Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
              title="Ukuran Teks Artikel"
            >
              <Type className="h-3.5 w-3.5 text-slate-400 mx-1.5" />
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeFontScale(sz)}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                    fontScale === sz
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {sz === "sm" ? "A-" : sz === "md" ? "A" : "A+"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              aria-label="Cari berita Liga Champions"
            >
              <Search className="h-4 w-4 text-slate-500" />
              <span className="hidden md:inline">Cari</span>
            </button>

            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                bookmarked
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
              <span className="hidden sm:inline">{bookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Search Drawer */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-white shadow-lg">
          <div className="mx-auto max-w-4xl px-4 py-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari artikel Liga Champions 2026 (mis. Real Madrid, PSG, Budapest, Format 36 Klub)..."
                  className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-4 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {searchResults.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => {
                    onOpenArticle(art);
                    setSearchOpen(false);
                  }}
                  className="rounded-xl border border-slate-200 p-3 text-left hover:border-blue-400 hover:bg-blue-50/40 transition cursor-pointer"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {art.category}
                  </span>
                  <div className="mt-0.5 text-xs font-bold text-slate-900 line-clamp-2">
                    {art.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenPrivacy();
            }}
            className="w-full text-left rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
          >
            Privacy Policy
          </button>
        </div>
      )}
    </header>
  );
};
