const DEFAULT_FOOTBALL_API_TOKEN = "51b0ceb4d9bd4dbe934a80b436a8b1ef";
const BASE_URL = "https://api.football-data.org/v4/competitions/CL";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const seasonParam = req.query?.season === "2025" ? "2025" : "2026";
  const token = process.env.FOOTBALL_DATA_API_KEY || DEFAULT_FOOTBALL_API_TOKEN;
  const headers = {
    "X-Auth-Token": token,
    Accept: "application/json",
  };

  try {
    const [standingsRes, matchesRes, scorersRes] = await Promise.all([
      fetch(`${BASE_URL}/standings?season=${seasonParam}`, { headers }),
      fetch(`${BASE_URL}/matches?season=${seasonParam}`, { headers }),
      fetch(`${BASE_URL}/scorers?season=${seasonParam}&limit=15`, { headers }),
    ]);

    if (!standingsRes.ok || !matchesRes.ok || !scorersRes.ok) {
      const status =
        !standingsRes.ok
          ? standingsRes.status
          : !matchesRes.ok
          ? matchesRes.status
          : scorersRes.status;
      return res.status(status).json({
        error: "Gagal mengambil pembaruan dari Football-Data.org",
        status,
      });
    }

    const [standingsData, matchesData, scorersData] = await Promise.all([
      standingsRes.json(),
      matchesRes.json(),
      scorersRes.json(),
    ]);

    // Cache selama 90 detik di CDN Edge Vercel agar hemat kuota 10 req/menit & tetap update otomatis
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=90, stale-while-revalidate=300"
    );

    return res.status(200).json({
      fetchedAt: new Date().toISOString(),
      season: seasonParam,
      competition: standingsData.competition || matchesData.competition,
      seasonInfo: standingsData.season || matchesData.matches?.[0]?.season,
      standings: standingsData.standings?.[0]?.table || [],
      matches: matchesData.matches || [],
      scorers: scorersData.scorers || [],
    });
  } catch (err) {
    return res.status(500).json({
      error: "Terjadi kendala koneksi ke server Football-Data.org",
      detail: err instanceof Error ? err.message : String(err),
    });
  }
}
