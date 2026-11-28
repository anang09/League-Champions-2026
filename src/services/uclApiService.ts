import rawSeed from "../data/uclLiveSeed.json";

export const FOOTBALL_DATA_API_TOKEN = "51b0ceb4d9bd4dbe934a80b436a8b1ef";
export const FOOTBALL_DATA_COMPETITION_CODE = "CL";
const DIRECT_BASE_URL = "https://api.football-data.org/v4/competitions/CL";

export type UclSeasonKey = "2026" | "2025";

export interface TeamRef {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
}

export interface StandingRow {
  position: number;
  team: TeamRef;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

export interface MatchScoreSide {
  home: number | null;
  away: number | null;
}

export interface MatchItem {
  id: number;
  utcDate: string;
  status: string;
  matchday: number | null;
  stage: string;
  homeTeam: TeamRef;
  awayTeam: TeamRef;
  score: {
    winner: string | null;
    duration: string;
    fullTime: MatchScoreSide;
    halfTime: MatchScoreSide;
    regularTime?: MatchScoreSide | null;
    extraTime?: MatchScoreSide | null;
    penalties?: MatchScoreSide | null;
  };
  referees?: { name: string; nationality?: string }[];
}

export interface ScorerItem {
  player: {
    id: number;
    name: string;
    nationality: string;
  };
  team: TeamRef;
  playedMatches: number;
  goals: number;
  assists: number;
  penalties: number;
}

export interface UclSeasonBundle {
  fetchedAt: string;
  season: UclSeasonKey;
  sourceMode: "vercel-live-api" | "direct-football-data-api" | "cached-seed";
  seasonInfo: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday: number;
  };
  standings: StandingRow[];
  matches: MatchItem[];
  scorers: ScorerItem[];
}

function normalizeTeam(t: Partial<TeamRef> | undefined): TeamRef {
  return {
    id: t?.id ?? 0,
    name: t?.name ?? "TBD",
    shortName: t?.shortName || t?.name || "TBD",
    tla: t?.tla ?? "---",
    crest: t?.crest || "https://crests.football-data.org/CL.png",
  };
}

export function getInitialSeedBundle(season: UclSeasonKey): UclSeasonBundle {
  const data = rawSeed[season];
  return {
    fetchedAt: data.fetchedAt,
    season,
    sourceMode: "cached-seed",
    seasonInfo: data.seasonInfo,
    standings: data.standings as StandingRow[],
    matches: data.matches as MatchItem[],
    scorers: data.scorers as ScorerItem[],
  };
}

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchUclSeasonBundle(season: UclSeasonKey): Promise<UclSeasonBundle> {
  // 1. Jalur Utama: Vercel Serverless Proxy (/api/ucl) — bebas masalah CORS di domain produksi
  try {
    const proxyRes = await fetchWithTimeout(`/api/ucl?season=${season}`, {
      headers: { Accept: "application/json" },
    });
    const contentType = proxyRes.headers.get("content-type") || "";
    if (proxyRes.ok && contentType.includes("application/json")) {
      const payload = await proxyRes.json();
      if (Array.isArray(payload.standings) && payload.standings.length > 0) {
        return {
          fetchedAt: payload.fetchedAt || new Date().toISOString(),
          season,
          sourceMode: "vercel-live-api",
          seasonInfo: payload.seasonInfo || getInitialSeedBundle(season).seasonInfo,
          standings: payload.standings.map((r: StandingRow) => ({
            ...r,
            team: normalizeTeam(r.team),
          })),
          matches: (payload.matches || []).map((m: MatchItem) => ({
            ...m,
            homeTeam: normalizeTeam(m.homeTeam),
            awayTeam: normalizeTeam(m.awayTeam),
          })),
          scorers: (payload.scorers || []).map((s: ScorerItem) => ({
            ...s,
            assists: s.assists ?? 0,
            penalties: s.penalties ?? 0,
            team: normalizeTeam(s.team),
          })),
        };
      }
    }
  } catch {
    // Lanjut ke jalur langsung jika /api/ucl belum berjalan (mis. mode lokal Vite)
  }

  // 2. Jalur Kedua: Koneksi Langsung ke api.football-data.org/v4 menggunakan token X-Auth-Token
  try {
    const headers = {
      "X-Auth-Token": FOOTBALL_DATA_API_TOKEN,
      Accept: "application/json",
    };

    const [stRes, maRes, scRes] = await Promise.all([
      fetchWithTimeout(`${DIRECT_BASE_URL}/standings?season=${season}`, { headers }),
      fetchWithTimeout(`${DIRECT_BASE_URL}/matches?season=${season}`, { headers }),
      fetchWithTimeout(`${DIRECT_BASE_URL}/scorers?season=${season}&limit=15`, { headers }),
    ]);

    if (stRes.ok && maRes.ok && scRes.ok) {
      const [stJson, maJson, scJson] = await Promise.all([
        stRes.json(),
        maRes.json(),
        scRes.json(),
      ]);

      const table = stJson.standings?.[0]?.table || [];
      if (table.length > 0) {
        return {
          fetchedAt: new Date().toISOString(),
          season,
          sourceMode: "direct-football-data-api",
          seasonInfo: stJson.season || getInitialSeedBundle(season).seasonInfo,
          standings: table.map((r: StandingRow) => ({
            ...r,
            team: normalizeTeam(r.team),
          })),
          matches: (maJson.matches || []).map((m: MatchItem) => ({
            ...m,
            homeTeam: normalizeTeam(m.homeTeam),
            awayTeam: normalizeTeam(m.awayTeam),
          })),
          scorers: (scJson.scorers || []).map((s: ScorerItem) => ({
            ...s,
            assists: s.assists ?? 0,
            penalties: s.penalties ?? 0,
            team: normalizeTeam(s.team),
          })),
        };
      }
    }
  } catch {
    // Gunakan snapshot sinkronisasi terakhir bila browser membatasi header CORS pada preview statis
  }

  // 3. Jalur Cadangan: Snapshot data resmi Football-Data.org
  const fallback = getInitialSeedBundle(season);
  return {
    ...fallback,
    fetchedAt: new Date().toISOString(),
  };
}

export function formatWibDateTime(utcDate: string): {
  dateLabel: string;
  timeWib: string;
  fullLabel: string;
} {
  const d = new Date(utcDate);
  if (Number.isNaN(d.getTime())) {
    return { dateLabel: utcDate, timeWib: "--:-- WIB", fullLabel: utcDate };
  }
  const dateLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(d);

  const timeOnly = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  })
    .format(d)
    .replace(".", ":");

  return {
    dateLabel,
    timeWib: `${timeOnly} WIB`,
    fullLabel: `${dateLabel} • ${timeOnly} WIB`,
  };
}

export function translateStageName(stage: string, matchday: number | null): string {
  switch (stage) {
    case "LEAGUE_STAGE":
      return matchday ? `League Phase • Pekan ${matchday}` : "League Phase";
    case "PLAYOFFS":
      return "Play-off Fase Gugur";
    case "LAST_16":
      return "Babak 16 Besar";
    case "QUARTER_FINALS":
      return "Perempat Final";
    case "SEMI_FINALS":
      return "Semifinal";
    case "FINAL":
      return "Final Liga Champions";
    default:
      return stage.replace(/_/g, " ");
  }
}
