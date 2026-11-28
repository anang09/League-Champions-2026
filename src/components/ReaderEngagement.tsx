import React, { useState } from "react";
import {
  Check,
  Copy,
  MessageSquare,
  Send,
  Share2,
  ThumbsUp,
} from "lucide-react";
import { INITIAL_UCL_COMMENTS, ReaderComment } from "../data/uclEditorialData";

export const ReaderEngagement: React.FC = () => {
  const [reactions, setReactions] = useState([
    { id: "akurat", emoji: "⚡", label: "Skor & Data Cepat", count: 214, active: false },
    { id: "lengkap", emoji: "🏆", label: "Klasemen Lengkap", count: 163, active: false },
    { id: "seru", emoji: "🔥", label: "Persaingan Panas", count: 289, active: false },
    { id: "wawasan", emoji: "📊", label: "Analisis Tajam", count: 127, active: false },
  ]);

  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<ReaderComment[]>(INITIAL_UCL_COMMENTS);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  const handleToggleReaction = (id: string) => {
    setReactions((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              active: !r.active,
              count: r.active ? r.count - 1 : r.count + 1,
            }
          : r
      )
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Abaikan bila clipboard dibatasi
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newComment: ReaderComment = {
      id: `c-${Date.now()}`,
      name: name.trim() || "Penggemar Liga Champions",
      city: city.trim() || "Indonesia",
      timeAgo: "Baru saja",
      avatarBg: "bg-blue-700",
      content: message.trim(),
      likes: 1,
      liked: true,
    };

    setComments((prev) => [newComment, ...prev]);
    setMessage("");
  };

  const handleLikeComment = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              liked: !c.liked,
              likes: c.liked ? c.likes - 1 : c.likes + 1,
            }
          : c
      )
    );
  };

  const shareText = encodeURIComponent(
    "Trending Global — Klasemen Live, Jadwal WIB & Top Skor Liga Champions UEFA 2026"
  );
  const shareUrl = encodeURIComponent("https://www.trending-global.space");

  return (
    <section id="diskusi-pembaca" className="mt-12 space-y-8 no-print">
      {/* Reactions & Share Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Tanggapan Pembaca &amp; Bagikan Halaman
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Bagikan pusat data Liga Champions UEFA 2026 ke komunitas sepak bola Anda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Tautan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Tautan</span>
                </>
              )}
            </button>
            <a
              href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white hover:opacity-95 transition"
            >
              <Share2 className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 transition"
            >
              Posting di X
            </a>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {reactions.map((rx) => (
            <button
              key={rx.id}
              type="button"
              onClick={() => handleToggleReaction(rx.id)}
              className={`rounded-xl border p-3 text-center transition cursor-pointer ${
                rx.active
                  ? "border-blue-700 bg-blue-50/70 ring-1 ring-blue-700"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="text-2xl">{rx.emoji}</div>
              <div className="mt-1 text-xs font-bold text-slate-800">{rx.label}</div>
              <div className="font-data mt-0.5 text-xs font-semibold text-blue-700">
                {rx.count}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-700" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Diskusi Penggemar ({comments.length})
            </h3>
          </div>
          <span className="text-xs text-slate-400">Trending Global Community</span>
        </div>

        <form onSubmit={handleSubmitComment} className="mt-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs sm:text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Kota / Klub Favorit (mis. Surabaya - Real Madrid)"
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs sm:text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis prediksi klub yang lolos Top 8 atau komentar pertandingan pekan ini..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 px-4 py-2 text-xs sm:text-sm font-bold text-white transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Kirim Komentar
            </button>
          </div>
        </form>

        <div className="mt-6 divide-y divide-slate-100">
          {comments.map((cm) => (
            <div key={cm.id} className="py-4 flex items-start gap-3.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${cm.avatarBg}`}
              >
                {cm.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-900">{cm.name}</span>
                  <span className="text-[11px] text-slate-400">• {cm.city}</span>
                  <span className="text-[11px] text-slate-400">• {cm.timeAgo}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {cm.content}
                </p>
                <button
                  type="button"
                  onClick={() => handleLikeComment(cm.id)}
                  className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer ${
                    cm.liked ? "text-blue-700" : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  <span>Suka ({cm.likes})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
