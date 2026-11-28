import { useCallback, useEffect, useState } from "react";
import {
  Award,
  Calendar,
  ChevronRight,
  Clock,
  Flame,
  Radio,
  Sparkles,
  Trophy,
  UserCheck,
} from "lucide-react";
import {
  UCL_MEDIA,
  UCL_NEWS_ARTICLES,
  UclArticle,
} from "./data/uclEditorialData";
import {
  UclSeasonBundle,
  UclSeasonKey,
  fetchUclSeasonBundle,
  getInitialSeedBundle,
} from "./services/uclApiService";
import { NewsHeader } from "./components/NewsHeader";
import { UclLiveHub } from "./components/UclLiveHub";
import { NewsSidebar } from "./components/NewsSidebar";
import { ReaderEngagement } from "./components/ReaderEngagement";
import { ArticleModal } from "./components/ArticleModal";
import { AdSenseUnit } from "./components/AdSenseUnit";
import { BottomLegalAndContact } from "./components/BottomLegalAndContact";

const AUTO_REFRESH_INTERVAL_SEC = 90;

export function App() {
  const [season, setSeason] = useState<UclSeasonKey>("2026");
  const [bundle, setBundle] = useState<UclSeasonBundle>(() => getInitialSeedBundle("2026"));
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState<boolean>(true);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState<number>(
    AUTO_REFRESH_INTERVAL_SEC
  );

  const [fontScale, setFontScale] = useState<"sm" | "md" | "lg">("md");
  const [bookmarked, setBookmarked] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeArticle, setActiveArticle] = useState<UclArticle | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const syncData = useCallback(
    async (targetSeason: UclSeasonKey, notifyUser = false) => {
      setIsSyncing(true);
      try {
        const fresh = await fetchUclSeasonBundle(targetSeason);
        setBundle(fresh);
        setSecondsUntilRefresh(AUTO_REFRESH_INTERVAL_SEC);
        if (notifyUser) {
          showToast("Data klasemen, skor & top skor berhasil diperbarui.");
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [showToast]
  );

  // Sync immediately when season changes or on initial load
  useEffect(() => {
    setBundle(getInitialSeedBundle(season));
    void syncData(season, false);
  }, [season, syncData]);

  // Automatic 90-second background polling
  useEffect(() => {
    if (!autoRefreshEnabled) return;

    const interval = setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          void syncData(season, false);
          return AUTO_REFRESH_INTERVAL_SEC;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [autoRefreshEnabled, season, syncData]);

  const handleToggleBookmark = () => {
    setBookmarked((prev) => {
      const next = !prev;
      showToast(
        next
          ? "Halaman Liga Champions 2026 disimpan ke daftar bacaan."
          : "Dihapus dari daftar bacaan."
      );
      return next;
    });
  };

  const leaderClub = bundle.standings[0];
  const topScorer = bundle.scorers[0];

  const bodyTextClass =
    fontScale === "sm"
      ? "text-[15px] leading-[1.8]"
      : fontScale === "lg"
      ? "text-[18px] leading-[1.9]"
      : "text-[16px] leading-[1.85]";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Floating Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#07102D] px-4 py-3 text-xs font-semibold text-white shadow-xl border border-blue-800">
          {toastMessage}
        </div>
      )}

      {/* Sticky Portal Header */}
      <NewsHeader
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        bookmarked={bookmarked}
        onToggleBookmark={handleToggleBookmark}
        articles={UCL_NEWS_ARTICLES}
        onOpenArticle={(art) => setActiveArticle(art)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {/* PRESTIGE CHAMPIONS LEAGUE HERO BANNER */}
      <section
        id="beranda-ucl"
        className="relative overflow-hidden bg-[#060D24] text-white border-b border-blue-950"
      >
        <div className="absolute inset-0 opacity-25">
          <img
            src={UCL_MEDIA.heroBudapest}
            alt="Atmosfer malam stadion Liga Champions Eropa"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B20] via-[#071235]/95 to-[#071235]/75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-blue-200/80 mb-4"
          >
            <span>Trending Global</span>
            <ChevronRight className="h-3.5 w-3.5 text-blue-400" />
            <span>Sepak Bola Eropa</span>
            <ChevronRight className="h-3.5 w-3.5 text-blue-400" />
            <span className="font-bold text-amber-300">UEFA Champions League 2026</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  Live Football-Data.org API
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-400/15 border border-amber-400/40 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Liga Champions UEFA 2026
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-white leading-[1.16]">
                Pusat Klasemen, Jadwal WIB, Top Skor &amp; Berita Liga Champions UEFA 2026
              </h1>

              <p className="mt-4 text-sm sm:text-base text-blue-100/85 leading-relaxed max-w-3xl">
                Pantau persaingan 36 klub terbaik Eropa di <em>League Phase</em> secara langsung dan otomatis. Dari kedigdayaan raksasa Spanyol dan juara bertahan PSG hingga perburuan sepatu emas Eropa, seluruh statistik disinkronkan berkala dari server resmi <em>Football-Data.org</em>.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#klasemen-ucl"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition shadow-md"
                >
                  <Trophy className="h-4 w-4 text-amber-300" />
                  Lihat Klasemen 36 Klub
                </a>
                <a
                  href="#jadwal-hasil"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition"
                >
                  <Calendar className="h-4 w-4 text-blue-300" />
                  Jadwal &amp; Hasil WIB
                </a>
                <a
                  href="#berita-ucl"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-transparent hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-blue-100 transition"
                >
                  Baca Liputan Utama
                </a>
              </div>
            </div>

            {/* Dynamic Live Snapshot Cards */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {leaderClub && (
                <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                      Pemuncak League Phase
                    </span>
                    <div className="mt-1 text-base font-extrabold text-white truncate">
                      #1 {leaderClub.team.shortName}
                    </div>
                    <div className="font-data text-xs text-blue-200 mt-0.5">
                      {leaderClub.points} Poin • {leaderClub.won}M {leaderClub.draw}S {leaderClub.lost}K (SG +{leaderClub.goalDifference})
                    </div>
                  </div>
                  <img
                    src={leaderClub.team.crest}
                    alt={leaderClub.team.name}
                    className="h-12 w-12 object-contain shrink-0"
                  />
                </div>
              )}

              {topScorer && (
                <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                      Pimpinan Top Skor
                    </span>
                    <div className="mt-1 text-base font-extrabold text-white truncate">
                      {topScorer.player.name}
                    </div>
                    <div className="font-data text-xs text-blue-200 mt-0.5">
                      {topScorer.goals} Gol • {topScorer.assists} Assist ({topScorer.team.shortName})
                    </div>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300">
                    <Award className="h-6 w-6" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT TWO-COLUMN LAYOUT */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-8 sm:py-10">
        {/* Top Horizontal AdSense Banner */}
        <AdSenseUnit className="mb-8" format="horizontal" label="Sponsor & Iklan • Google AdSense" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* LEFT PRIMARY COLUMN: LIVE DATA HUB + EDITORIAL ARTICLES */}
          <div className="lg:col-span-8 min-w-0">
            {/* Auto-Updating Football-Data.org Hub */}
            <UclLiveHub
              bundle={bundle}
              season={season}
              onChangeSeason={(nextSeason) => setSeason(nextSeason)}
              isSyncing={isSyncing}
              secondsUntilRefresh={secondsUntilRefresh}
              autoRefreshEnabled={autoRefreshEnabled}
              onToggleAutoRefresh={() => setAutoRefreshEnabled((v) => !v)}
              onManualRefresh={() => void syncData(season, true)}
            />

            {/* Mid-Content AdSense Slot */}
            <AdSenseUnit className="my-8" format="auto" />

            {/* EDITORIAL FEATURE ARTICLE & NEWS SECTION */}
            <article
              id="berita-ucl"
              className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs"
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 rounded bg-red-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  <Flame className="h-3 w-3" />
                  Laporan Utama
                </span>
                <span className="text-xs font-bold text-blue-700">
                  Jurnalisme Data Sepak Bola Eropa
                </span>
              </div>

              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
                Era Baru Liga Champions UEFA 2026: Mengapa Setiap Laga League Phase Kini Serasa Partai Final?
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-slate-100 py-3 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A1740] text-white font-bold text-xs">
                    TG
                  </span>
                  <span className="font-bold text-slate-900">Redaksi Olahraga Trending Global</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <UserCheck className="h-3 w-3" /> Terverifikasi
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> 6 menit baca
                </span>
              </div>

              <div className={`mt-6 space-y-5 text-slate-700 ${bodyTextClass}`}>
                <p className="editorial-dropcap">
                  <strong>JAKARTA, TRENDING GLOBAL —</strong> Transformasi format Liga Champions UEFA menjadi satu klasemen besar beranggotakan 36 klub telah mengubah lanskap taktik klub-klub elite Benua Biru sepanjang tahun 2026. Jika pada format fase grup lawas sebuah raksasa Eropa sering kali sudah bisa mengistirahatkan pemain inti pada pekan kelima, kini selisih satu gol saja dapat membedakan kelolosan otomatis ke Babak 16 Besar dengan keharusan menjalani dua laga ekstra di putaran <em>Play-off</em>.
                </p>

                <p>
                  Berkaca pada edisi 2025/26 yang berpuncak di <strong>Puskás Aréna, Budapest</strong> pada 30 Mei 2026—ketika Paris Saint-Germain sukses mempertahankan mahkota Eropa lewat kemenangan adu penalti 4–3 atas Arsenal setelah bermain imbang 1–1 selama 120 menit—konsistensi di fase gugur terbukti menuntut kedalaman skuad yang prima. Klub yang mampu mengunci posisi delapan besar pada <em>League Phase</em> mendapatkan keuntungan krusial berupa waktu pemulihan fisik sepanjang bulan Februari serta status tuan rumah pada leg kedua babak 16 besar.
                </p>

                <p>
                  Pada kampanye musim baru 2026/27 yang sedang bergulir, data langsung dari <em>Football-Data.org</em> memperlihatkan betapa agresifnya klub-klub unggulan memburu selisih gol sejak pekan pembuka. Real Madrid melaju sempurna di pucuk tabel, dibuntuti produktivitas luar biasa PSG, kebangkitan Barcelona, serta kejutan segar dari debutan dan kuda hitam yang menolak sekadar menjadi pelengkap kompetisi.
                </p>
              </div>

              {/* 4 Clickable Analysis News Cards */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-editorial text-xl font-bold text-slate-950">
                    Berita &amp; Analisis Pilihan Liga Champions 2026
                  </h3>
                  <span className="text-xs text-slate-400">Klik untuk baca penuh</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {UCL_NEWS_ARTICLES.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setActiveArticle(art)}
                      className="group rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white overflow-hidden text-left hover:border-blue-400 hover:shadow-md transition flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-slate-200">
                        <img
                          src={art.image}
                          alt={art.title}
                          loading="lazy"
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                            {art.category}
                          </span>
                          <h4 className="mt-1 font-bold text-sm sm:text-base text-slate-900 group-hover:text-blue-700 leading-snug transition">
                            {art.title}
                          </h4>
                          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                          <span>{art.readTime}</span>
                          <span className="font-bold text-blue-700">Baca Artikel →</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </article>

            {/* Reader Engagement & Comments */}
            <ReaderEngagement />
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 no-print">
            <NewsSidebar
              articles={UCL_NEWS_ARTICLES}
              onOpenArticle={(art) => setActiveArticle(art)}
              onOpenPrivacy={() => setPrivacyOpen(true)}
            />
          </div>
        </div>
      </main>

      {/* BOTTOM SECTION: ABOUT US, CONTACT US (trending-global@mail.com) & PRIVACY POLICY */}
      <BottomLegalAndContact
        privacyOpen={privacyOpen}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onClosePrivacy={() => setPrivacyOpen(false)}
      />

      {/* Quick-Read News Modal */}
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}

export default App;
