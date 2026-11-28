import React, { useMemo, useState } from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Radio,
  RefreshCw,
  Search,
  Shield,
  Trophy,
} from "lucide-react";
import {
  MatchItem,
  StandingRow,
  UclSeasonBundle,
  UclSeasonKey,
  formatWibDateTime,
  translateStageName,
} from "../services/uclApiService";

interface UclLiveHubProps {
  bundle: UclSeasonBundle;
  season: UclSeasonKey;
  onChangeSeason: (s: UclSeasonKey) => void;
  isSyncing: boolean;
  secondsUntilRefresh: number;
  autoRefreshEnabled: boolean;
  onToggleAutoRefresh: () => void;
  onManualRefresh: () => void;
}

function exportCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const content = [
    headers.join(","),
    ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const ClubCrest: React.FC<{ src: string; alt: string; size?: string }> = ({
  src,
  alt,
  size = "h-6 w-6",
}) => {
  const [broken, setBroken] = useState(false);
  if (broken || !src) {
    return (
      <span
        className={`inline-flex ${size} shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500`}
      >
        <Shield className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBroken(true)}
      className={`${size} shrink-0 object-contain`}
    />
  );
};

export const UclLiveHub: React.FC<UclLiveHubProps> = ({
  bundle,
  season,
  onChangeSeason,
  isSyncing,
  secondsUntilRefresh,
  autoRefreshEnabled,
  onToggleAutoRefresh,
  onManualRefresh,
}) => {
  // Standings state
  const [clubQuery, setClubQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<"all" | "top8" | "playoff" | "elim">("all");
  const [showAllStandings, setShowAllStandings] = useState(false);

  // Matches state
  const defaultStageFilter =
    season === "2026"
      ? `MD-${bundle.seasonInfo.currentMatchday || 5}`
      : "KNOCKOUT";
  const [selectedMatchGroup, setSelectedMatchGroup] = useState<string>(defaultStageFilter);
  const [matchStatusFilter, setMatchStatusFilter] = useState<"ALL" | "FINISHED" | "UPCOMING">(
    "ALL"
  );
  const [matchTeamSearch, setMatchTeamSearch] = useState("");

  // Keep selectedMatchGroup in sync when season changes
  React.useEffect(() => {
    if (season === "2026") {
      setSelectedMatchGroup(`MD-${bundle.seasonInfo.currentMatchday || 5}`);
    } else {
      setSelectedMatchGroup("KNOCKOUT");
    }
  }, [season, bundle.seasonInfo.currentMatchday]);

  const syncedWib = useMemo(() => {
    return formatWibDateTime(bundle.fetchedAt).timeWib;
  }, [bundle.fetchedAt]);

  // Filtered Standings
  const filteredStandings = useMemo(() => {
    const q = clubQuery.trim().toLowerCase();
    return bundle.standings.filter((row) => {
      if (zoneFilter === "top8" && row.position > 8) return false;
      if (zoneFilter === "playoff" && (row.position < 9 || row.position > 24)) return false;
      if (zoneFilter === "elim" && row.position < 25) return false;
      if (
        q &&
        !row.team.name.toLowerCase().includes(q) &&
        !row.team.shortName.toLowerCase().includes(q) &&
        !row.team.tla.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [bundle.standings, clubQuery, zoneFilter]);

  const displayedStandings = useMemo(() => {
    if (showAllStandings || clubQuery.trim() || zoneFilter !== "all") {
      return filteredStandings;
    }
    return filteredStandings.slice(0, 16);
  }, [filteredStandings, showAllStandings, clubQuery, zoneFilter]);

  // Match Tabs Options
  const matchTabOptions = useMemo(() => {
    if (season === "2026") {
      return [
        { id: "MD-1", label: "Pekan 1" },
        { id: "MD-2", label: "Pekan 2" },
        { id: "MD-3", label: "Pekan 3" },
        { id: "MD-4", label: "Pekan 4" },
        { id: "MD-5", label: "Pekan 5" },
        { id: "MD-6", label: "Pekan 6" },
        { id: "MD-7", label: "Pekan 7" },
        { id: "MD-8", label: "Pekan 8" },
      ];
    }
    return [
      { id: "KNOCKOUT", label: "Semua Fase Gugur" },
      { id: "STAGE-FINAL", label: "Final Budapest" },
      { id: "STAGE-SEMI_FINALS", label: "Semifinal" },
      { id: "STAGE-QUARTER_FINALS", label: "Perempat Final" },
      { id: "STAGE-LAST_16", label: "16 Besar" },
      { id: "STAGE-PLAYOFFS", label: "Play-off" },
    ];
  }, [season]);

  // Filtered Matches
  const filteredMatches = useMemo(() => {
    const q = matchTeamSearch.trim().toLowerCase();
    return bundle.matches
      .filter((m) => {
        if (selectedMatchGroup.startsWith("MD-")) {
          const md = Number(selectedMatchGroup.replace("MD-", ""));
          if (m.matchday !== md) return false;
        } else if (selectedMatchGroup === "KNOCKOUT") {
          if (m.stage === "LEAGUE_STAGE") return false;
        } else if (selectedMatchGroup.startsWith("STAGE-")) {
          const stg = selectedMatchGroup.replace("STAGE-", "");
          if (m.stage !== stg) return false;
        }

        if (matchStatusFilter === "FINISHED" && m.status !== "FINISHED") return false;
        if (matchStatusFilter === "UPCOMING" && m.status === "FINISHED") return false;

        if (
          q &&
          !m.homeTeam.name.toLowerCase().includes(q) &&
          !m.homeTeam.shortName.toLowerCase().includes(q) &&
          !m.awayTeam.name.toLowerCase().includes(q) &&
          !m.awayTeam.shortName.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  }, [bundle.matches, selectedMatchGroup, matchStatusFilter, matchTeamSearch]);

  const getQualificationZoneBadge = (row: StandingRow) => {
    if (row.position <= 8) {
      return {
        rowBorder: "border-l-4 border-l-emerald-500",
        posBg: "bg-emerald-600 text-white",
        label: "16 Besar",
        labelCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
      };
    }
    if (row.position <= 24) {
      return {
        rowBorder: "border-l-4 border-l-blue-500",
        posBg: "bg-blue-600 text-white",
        label: "Play-off",
        labelCls: "bg-blue-50 text-blue-700 border-blue-200",
      };
    }
    return {
      rowBorder: "border-l-4 border-l-slate-300",
      posBg: "bg-slate-200 text-slate-700",
      label: "Eliminasi",
      labelCls: "bg-slate-100 text-slate-500 border-slate-200",
    };
  };

  const renderMatchScore = (m: MatchItem) => {
    const isFinished = m.status === "FINISHED";
    const isLive = m.status === "IN_PLAY" || m.status === "PAUSED";

    if (!isFinished && !isLive) {
      const wib = formatWibDateTime(m.utcDate);
      return (
        <div className="text-center px-2">
          <span className="font-data inline-block rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-800">
            {wib.timeWib}
          </span>
        </div>
      );
    }

    const hasPenalties =
      m.score.duration === "PENALTY_SHOOTOUT" &&
      m.score.regularTime &&
      m.score.regularTime.home !== null;

    const mainHome = hasPenalties
      ? (m.score.regularTime?.home ?? 0) + (m.score.extraTime?.home ?? 0)
      : m.score.fullTime.home ?? 0;
    const mainAway = hasPenalties
      ? (m.score.regularTime?.away ?? 0) + (m.score.extraTime?.away ?? 0)
      : m.score.fullTime.away ?? 0;

    return (
      <div className="text-center px-2">
        <div
          className={`font-data inline-flex items-center gap-2 rounded-lg px-3 py-1 text-sm font-extrabold ${
            isLive
              ? "bg-red-600 text-white animate-pulse"
              : "bg-slate-900 text-white"
          }`}
        >
          <span>{mainHome}</span>
          <span className="text-slate-400">:</span>
          <span>{mainAway}</span>
        </div>
        {m.score.duration === "PENALTY_SHOOTOUT" && (
          <div className="mt-1 font-data text-[10px] font-bold text-amber-700">
            Adu Penalti ({m.score.fullTime.home}–{m.score.fullTime.away} tot)
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* LIVE API CONTROL & SEASON SWITCHER BAR */}
      <div className="rounded-2xl bg-gradient-to-r from-[#07102D] via-[#0E1E52] to-[#0A1740] text-white p-4 sm:p-5 shadow-md border border-blue-900/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                AUTO-UPDATE AKTIF
              </span>
              <span className="font-data text-[11px] text-blue-200/90">
                Football-Data.org API v4 • Kompetisi: CL
              </span>
            </div>
            <h2 className="mt-1.5 font-editorial text-xl sm:text-2xl font-bold text-white">
              Pusat Data Langsung Liga Champions UEFA
            </h2>
            <p className="text-xs text-blue-200/80 mt-0.5">
              Terakhir disinkronkan pukul <strong className="text-white">{syncedWib}</strong> •{" "}
              {autoRefreshEnabled
                ? `Pembaruan otomatis berikutnya dalam ${secondsUntilRefresh} detik`
                : "Pembaruan otomatis dijeda"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
              <button
                type="button"
                onClick={() => onChangeSeason("2026")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  season === "2026"
                    ? "bg-white text-[#07102D] shadow-xs"
                    : "text-blue-100 hover:text-white"
                }`}
              >
                Musim 2026/27 (Live)
              </button>
              <button
                type="button"
                onClick={() => onChangeSeason("2025")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  season === "2025"
                    ? "bg-amber-400 text-slate-950 shadow-xs"
                    : "text-blue-100 hover:text-white"
                }`}
              >
                Final 2026 Budapest
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleAutoRefresh}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                autoRefreshEnabled
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                  : "border-white/20 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
              title="Aktifkan/Matikan sinkronisasi otomatis tiap 90 detik"
            >
              <Radio className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {autoRefreshEnabled ? "Auto 90d: ON" : "Auto: OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={onManualRefresh}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer shadow-xs"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Menyinkronkan..." : "Perbarui Sekarang"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: KLASEMEN RESMI 36 KLUB LEAGUE PHASE */}
      <section
        id="klasemen-ucl"
        className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
      >
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Trophy className="h-4 w-4" />
                <span>
                  {season === "2026"
                    ? `Klasemen League Phase 2026/27 • Pekan ke-${bundle.seasonInfo.currentMatchday}`
                    : "Klasemen Akhir League Phase Edisi 2025/26"}
                </span>
              </div>
              <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-950">
                Tabel Resmi 36 Klub Liga Champions UEFA
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Peringkat 1–8 lolos langsung ke 16 Besar • Peringkat 9–24 masuk Play-off Fase Gugur • 25–36 tereliminasi.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                exportCsv(
                  `klasemen-ucl-${season}.csv`,
                  ["Pos", "Klub", "Main", "M", "S", "K", "GM", "GK", "SG", "Poin"],
                  bundle.standings.map((r) => [
                    r.position,
                    r.team.name,
                    r.playedGames,
                    r.won,
                    r.draw,
                    r.lost,
                    r.goalsFor,
                    r.goalsAgainst,
                    r.goalDifference,
                    r.points,
                  ])
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh CSV
            </button>
          </div>

          {/* Filter Bar */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
              {[
                { id: "all", label: "Semua (36)" },
                { id: "top8", label: "Top 8 (16 Besar)" },
                { id: "playoff", label: "9–24 (Play-off)" },
                { id: "elim", label: "25–36 (Eliminasi)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setZoneFilter(tab.id as typeof zoneFilter)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    zoneFilter === tab.id
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={clubQuery}
                onChange={(e) => setClubQuery(e.target.value)}
                placeholder="Cari klub (mis. Real Madrid, PSG, Arsenal)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Standings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-4 pr-2 w-12">#</th>
                <th className="py-3 px-2">Klub</th>
                <th className="py-3 px-2 text-center">Main</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">M</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">S</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">K</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">GM–GK</th>
                <th className="py-3 px-2 text-center">SG</th>
                <th className="py-3 px-3 text-center">Poin</th>
                <th className="py-3 pl-2 pr-4 text-right hidden sm:table-cell">Zona</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {displayedStandings.map((row) => {
                const badge = getQualificationZoneBadge(row);
                return (
                  <tr
                    key={row.team.id || row.position}
                    className={`hover:bg-blue-50/30 transition ${badge.rowBorder}`}
                  >
                    <td className="py-2.5 pl-4 pr-2">
                      <span
                        className={`font-data inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${badge.posBg}`}
                      >
                        {row.position}
                      </span>
                    </td>
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2.5">
                        <ClubCrest src={row.team.crest} alt={row.team.name} size="h-6 w-6" />
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate max-w-[150px] sm:max-w-none">
                            {row.team.shortName || row.team.name}
                          </div>
                          <div className="text-[10px] text-slate-400 hidden md:block">
                            {row.team.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center font-data text-slate-600">
                      {row.playedGames}
                    </td>
                    <td className="py-2.5 px-2 text-center font-data text-emerald-700 font-semibold hidden sm:table-cell">
                      {row.won}
                    </td>
                    <td className="py-2.5 px-2 text-center font-data text-slate-500 hidden sm:table-cell">
                      {row.draw}
                    </td>
                    <td className="py-2.5 px-2 text-center font-data text-rose-600 hidden sm:table-cell">
                      {row.lost}
                    </td>
                    <td className="py-2.5 px-2 text-center font-data text-slate-500 hidden md:table-cell">
                      {row.goalsFor}–{row.goalsAgainst}
                    </td>
                    <td className="py-2.5 px-2 text-center font-data font-semibold text-slate-700">
                      {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="font-data inline-block rounded-md bg-slate-900 px-2 py-0.5 text-xs font-extrabold text-white">
                        {row.points}
                      </span>
                    </td>
                    <td className="py-2.5 pl-2 pr-4 text-right hidden sm:table-cell">
                      <span
                        className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${badge.labelCls}`}
                      >
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Expand / Collapse all 36 clubs */}
        {!clubQuery.trim() && zoneFilter === "all" && filteredStandings.length > 16 && (
          <div className="border-t border-slate-100 bg-slate-50/70 p-3 text-center">
            <button
              type="button"
              onClick={() => setShowAllStandings((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 transition cursor-pointer shadow-2xs"
            >
              {showAllStandings ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Ringkas Tampilan ke 16 Besar
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  Tampilkan Seluruh 36 Klub Peserta
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* SECTION 2: JADWAL & HASIL PERTANDINGAN OTOMATIS (WIB) */}
      <section
        id="jadwal-hasil"
        className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
      >
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Calendar className="h-4 w-4" />
                <span>Jadwal &amp; Skor Resmi • Konversi Otomatis WIB</span>
              </div>
              <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-950">
                {season === "2026"
                  ? "Hasil & Jadwal Pertandingan Liga Champions 2026/27"
                  : "Rekap Babak Gugur & Final Liga Champions 2026 Budapest"}
              </h3>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              {[
                { id: "ALL", label: "Semua" },
                { id: "FINISHED", label: "Selesai" },
                { id: "UPCOMING", label: "Akan Datang" },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setMatchStatusFilter(st.id as typeof matchStatusFilter)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    matchStatusFilter === st.id
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Matchday / Stage Selector Pills */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1">
            {matchTabOptions.map((opt) => {
              const active = selectedMatchGroup === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedMatchGroup(opt.id)}
                  className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    active
                      ? "bg-[#0A1740] text-white border-[#0A1740]"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Match Club Filter */}
          <div className="mt-3 relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={matchTeamSearch}
              onChange={(e) => setMatchTeamSearch(e.target.value)}
              placeholder="Filter pertandingan berdasarkan nama klub..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Matches Grid */}
        <div className="p-4 sm:p-6 bg-slate-50/50">
          {filteredMatches.length === 0 ? (
            <div className="py-10 text-center text-xs sm:text-sm text-slate-500">
              Tidak ada pertandingan yang cocok dengan filter saat ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredMatches.map((m) => {
                const wib = formatWibDateTime(m.utcDate);
                const isFinished = m.status === "FINISHED";
                return (
                  <div
                    key={m.id}
                    className="rounded-xl border border-slate-200/90 bg-white p-3.5 hover:border-blue-300 transition shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 border-b border-slate-100 pb-2 mb-3">
                      <span className="font-semibold text-blue-800 truncate">
                        {translateStageName(m.stage, m.matchday)}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 font-data text-[11px]">
                        {isFinished ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                            <CheckCircle2 className="h-3 w-3" /> Selesai • {wib.dateLabel}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-600">
                            <Clock className="h-3 w-3 text-blue-600" /> {wib.dateLabel}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="grid grid-cols-11 items-center gap-1">
                      {/* Home */}
                      <div className="col-span-4 flex items-center justify-end gap-2 text-right min-w-0">
                        <span
                          className={`text-xs sm:text-sm truncate ${
                            m.score.winner === "HOME_TEAM"
                              ? "font-extrabold text-slate-950"
                              : "font-semibold text-slate-700"
                          }`}
                        >
                          {m.homeTeam.shortName}
                        </span>
                        <ClubCrest src={m.homeTeam.crest} alt={m.homeTeam.name} size="h-6 w-6" />
                      </div>

                      {/* Score / Kickoff Time */}
                      <div className="col-span-3 flex justify-center">{renderMatchScore(m)}</div>

                      {/* Away */}
                      <div className="col-span-4 flex items-center justify-start gap-2 text-left min-w-0">
                        <ClubCrest src={m.awayTeam.crest} alt={m.awayTeam.name} size="h-6 w-6" />
                        <span
                          className={`text-xs sm:text-sm truncate ${
                            m.score.winner === "AWAY_TEAM"
                              ? "font-extrabold text-slate-950"
                              : "font-semibold text-slate-700"
                          }`}
                        >
                          {m.awayTeam.shortName}
                        </span>
                      </div>
                    </div>

                    {(m.referees?.[0]?.name ||
                      (isFinished && m.score.halfTime.home !== null)) && (
                      <div className="mt-2.5 pt-2 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400">
                        <span>
                          {m.score.halfTime.home !== null
                            ? `Babak 1 (HT): ${m.score.halfTime.home}–${m.score.halfTime.away}`
                            : "Waktu Kick-off WIB"}
                        </span>
                        {m.referees?.[0]?.name && <span>Wasit: {m.referees[0].name}</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: TOP SKOR & ASSIST RESMI */}
      <section
        id="top-skor"
        className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
      >
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600">
              <Award className="h-4 w-4" />
              <span>Golden Boot Race • Data Resmi Football-Data.org</span>
            </div>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-950">
              Daftar Pencetak Gol Terbanyak ({season === "2026" ? "Musim 2026/27" : "Edisi 2025/26"})
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              exportCsv(
                `top-skor-ucl-${season}.csv`,
                ["Peringkat", "Pemain", "Kebangsaan", "Klub", "Main", "Gol", "Assist"],
                bundle.scorers.map((s, idx) => [
                  idx + 1,
                  s.player.name,
                  s.player.nationality,
                  s.team.shortName,
                  s.playedMatches,
                  s.goals,
                  s.assists,
                ])
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </button>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {bundle.scorers.slice(0, 10).map((item, idx) => (
            <div
              key={item.player.id || item.player.name}
              className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 transition ${
                idx < 3
                  ? "border-amber-200/90 bg-gradient-to-r from-amber-50/50 to-white"
                  : "border-slate-200/80 bg-white hover:bg-slate-50/70"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-data flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                    idx === 0
                      ? "bg-amber-500 text-white"
                      : idx < 3
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {idx + 1}
                </span>
                <ClubCrest src={item.team.crest} alt={item.team.name} size="h-7 w-7" />
                <div className="min-w-0">
                  <div className="font-bold text-sm text-slate-900 truncate">
                    {item.player.name}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {item.team.shortName} • {item.player.nationality} ({item.playedMatches} laga)
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="font-data text-base font-extrabold text-blue-700">
                    {item.goals} <span className="text-[10px] font-semibold uppercase">Gol</span>
                  </div>
                  <div className="font-data text-[11px] text-slate-500">
                    {item.assists} Assist
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
