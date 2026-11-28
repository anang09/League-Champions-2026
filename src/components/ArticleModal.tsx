import React, { useEffect } from "react";
import { Clock, Trophy, User, X } from "lucide-react";
import { UclArticle } from "../data/uclEditorialData";

interface ArticleModalProps {
  article: UclArticle | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (article) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
    >
      <div
        className="relative my-8 w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-slate-900/70 p-2 text-white hover:bg-slate-900 transition cursor-pointer"
            aria-label="Tutup jendela baca"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="inline-block rounded bg-blue-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <h2
              id="modal-article-title"
              className="mt-2 font-editorial text-xl sm:text-2xl font-bold leading-snug"
            >
              {article.title}
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-7 max-h-[65vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-b border-slate-100 pb-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              <User className="h-3.5 w-3.5 text-blue-700" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {article.publishedAt} • {article.readTime}
            </span>
            <span>{article.views}</span>
          </div>

          <div className="mt-4 rounded-xl bg-blue-50 border border-blue-200/80 p-3.5 flex items-center gap-3">
            <Trophy className="h-5 w-5 text-blue-700 shrink-0" />
            <div className="text-xs font-semibold text-blue-950">
              Fakta Kunci: <span className="font-bold">{article.keyStat}</span>
            </div>
          </div>

          <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-800 leading-relaxed">
            {article.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition cursor-pointer"
            >
              Tutup Artikel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
