import React, { useState } from "react";
import {
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Flame,
  Hash,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  INITIAL_UCL_POLL,
  UCL_KEY_CALENDAR,
  UclArticle,
} from "../data/uclEditorialData";
import { AdSenseUnit } from "./AdSenseUnit";

interface NewsSidebarProps {
  articles: UclArticle[];
  onOpenArticle: (article: UclArticle) => void;
  onOpenPrivacy: () => void;
}

const UCL_TAGS = [
  { label: "ChampionsLeague2026", target: "#beranda-ucl" },
  { label: "LeaguePhase36Klub", target: "#klasemen-ucl" },
  { label: "JadwalUCLWIB", target: "#jadwal-hasil" },
  { label: "TopSkorUCL", target: "#top-skor" },
  { label: "RealMadrid", target: "#klasemen-ucl" },
  { label: "PSG", target: "#klasemen-ucl" },
  { label: "FinalBudapest", target: "#berita-ucl" },
];

export const NewsSidebar: React.FC<NewsSidebarProps> = ({
  articles,
  onOpenArticle,
  onOpenPrivacy,
}) => {
  const [pollOptions, setPollOptions] = useState(INITIAL_UCL_POLL);
  const [votedId, setVotedId] = useState<string | null>(null);

  const totalVotes = pollOptions.reduce((acc, item) => acc + item.votes, 0);

  const handleVote = (optionId: string) => {
    if (votedId) return;
    setPollOptions((prev) =>
      prev.map((opt) => (opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt))
    );
    setVotedId(optionId);
  };

  return (
    <aside className="space-y-6">
      {/* Quick Competition Fact Card */}
      <div className="rounded-2xl border border-blue-950 bg-gradient-to-br from-[#07102D] to-[#0E1E52] text-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
            Format Kompetisi UEFA
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
            Kode API: CL
          </span>
        </div>
        <h3 className="mt-1.5 font-editorial text-lg font-bold">
          Liga Champions Era 36 Klub
        </h3>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="font-data text-2xl font-extrabold text-white">36</div>
            <div className="text-[11px] text-blue-200/80">Klub di Klasemen Tunggal</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="font-data text-2xl font-extrabold text-emerald-400">Top 8</div>
            <div className="text-[11px] text-blue-200/80">Lolos Langsung 16 Besar</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="font-data text-2xl font-extrabold text-amber-300">9 – 24</div>
            <div className="text-[11px] text-blue-200/80">Zona Play-off 2 Leg</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="font-data text-2xl font-extrabold text-blue-300">189</div>
            <div className="text-[11px] text-blue-200/80">Total Laga Semusim</div>
          </div>
        </div>
      </div>

      {/* Responsive AdSense Slot */}
      <AdSenseUnit format="rectangle" />

      {/* Popular UCL Articles */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Flame className="h-4 w-4 text-red-600" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Sorotan &amp; Analisis Terpopuler
          </h3>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {articles.map((art, index) => (
            <button
              key={art.id}
              type="button"
              onClick={() => onOpenArticle(art)}
              className="group w-full py-3.5 flex items-start gap-3.5 text-left cursor-pointer"
            >
              <span className="font-editorial text-2xl font-bold leading-none text-slate-300 group-hover:text-blue-700 transition">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  {art.category}
                </span>
                <h4 className="mt-0.5 text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 leading-snug transition">
                  {art.title}
                </h4>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                  <span>{art.views}</span>
                  <span>•</span>
                  <span>{art.readTime}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Fan Poll */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <BarChart3 className="h-4 w-4 text-blue-700" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Polling Penggemar UCL
          </h3>
        </div>
        <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
          Klub mana yang paling berpeluang mengangkat trofi Si Kuping Besar musim ini?
        </p>

        <div className="mt-3 space-y-2">
          {pollOptions.map((opt) => {
            const pct = Math.round((opt.votes / totalVotes) * 100);
            const isChosen = votedId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleVote(opt.id)}
                disabled={Boolean(votedId)}
                className={`relative w-full overflow-hidden rounded-xl border p-2.5 text-left transition ${
                  isChosen
                    ? "border-blue-700 bg-blue-50/50"
                    : votedId
                    ? "border-slate-200 bg-slate-50/40 cursor-default"
                    : "border-slate-200 hover:border-blue-400 hover:bg-slate-50 cursor-pointer"
                }`}
              >
                {votedId && (
                  <div
                    className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                      isChosen ? "bg-blue-100/80" : "bg-slate-200/50"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                )}
                <div className="relative flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                    {isChosen && <CheckCircle2 className="h-3.5 w-3.5 text-blue-700 shrink-0" />}
                    {opt.label}
                  </span>
                  {votedId && (
                    <span className="font-data font-bold text-slate-900 shrink-0">{pct}%</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>Total suara: {totalVotes.toLocaleString("id-ID")} pembaca</span>
          <span>{votedId ? "Pilihan Anda tercatat!" : "Klik salah satu klub"}</span>
        </div>
      </div>

      {/* Key Calendar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <CalendarClock className="h-4 w-4 text-blue-700" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Kalender Fase Kompetisi
          </h3>
        </div>

        <ol className="mt-4 relative border-l border-slate-200 ml-2 space-y-4">
          {UCL_KEY_CALENDAR.map((item) => (
            <li key={item.stage} className="ml-4">
              <div className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-700" />
              <div className="text-xs font-bold text-slate-900">{item.stage}</div>
              <div className="font-data text-xs font-semibold text-blue-700 mt-0.5">
                {item.dateInfo}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">{item.detail}</div>
            </li>
          ))}
        </ol>
      </div>

      {/* Quick Contact & Policy Sidebar Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <Hash className="h-4 w-4 text-slate-600" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Topik &amp; Informasi Resmi
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {UCL_TAGS.map((tag) => (
            <a
              key={tag.label}
              href={tag.target}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition"
            >
              #{tag.label}
            </a>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-blue-700 shrink-0" />
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-data font-semibold text-blue-700 hover:underline truncate"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 underline cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Baca Privacy Policy Trending Global</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
