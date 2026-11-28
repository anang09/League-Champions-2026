import React, { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdSenseUnitProps {
  slot?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal";
  className?: string;
  label?: string;
}

export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({
  slot = "auto",
  format = "auto",
  className = "",
  label = "Iklan • Google AdSense",
}) => {
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const el = insRef.current;
    if (!el) return;
    if (el.getAttribute("data-adsbygoogle-status")) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Abaikan jika skrip AdSense belum dimuat atau diblokir ekstensi peramban
    }
  }, []);

  return (
    <div
      className={`no-print rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-center overflow-hidden ${className}`}
      aria-label="Ruang Iklan"
    >
      <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </div>
      <ins
        ref={insRef}
        className="adsbygoogle block min-h-[90px] w-full"
        style={{ display: "block" }}
        data-ad-client="ca-pub-1195464297538058"
        data-ad-slot={slot !== "auto" ? slot : undefined}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};
