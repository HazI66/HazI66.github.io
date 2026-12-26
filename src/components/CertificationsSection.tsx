"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import { portfolioData, type CertificationItem } from "@/data/portfolio";

const ALL_CERTS = portfolioData.certifications;
const CSIRT_CERTS = ALL_CERTS.filter((c) => c.category === "CSIRT");
const TECH_CERTS = ALL_CERTS.filter((c) => c.category === "Certification");

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction * 44,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction * -44,
    opacity: 0,
    scale: 0.98,
  }),
};

function CredentialMark({ isCsirt }: { isCsirt: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-4 w-4 items-center justify-center shrink-0"
    >
      <svg
        width="9"
        height="9"
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {isCsirt ? (
          <path d="M5 0.5L9.5 5L5 9.5L0.5 5L5 0.5Z" fill="#E6AD63" />
        ) : (
          <circle cx="5" cy="5" r="2.6" fill="#D99345" opacity="0.85" />
        )}
      </svg>
    </span>
  );
}

export default function CertificationsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, true>>({});
  const touchStartX = useRef<number | null>(null);

  const selectedCert: CertificationItem | null =
    selectedIndex !== null ? ALL_CERTS[selectedIndex] ?? null : null;

  const markLoaded = useCallback((src: string) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const openById = (id: string) => {
    const idx = ALL_CERTS.findIndex((c) => c.id === id);
    if (idx !== -1) {
      setDirection(1);
      setSelectedIndex(idx);
    }
  };

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + ALL_CERTS.length) % ALL_CERTS.length
    );
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % ALL_CERTS.length
    );
  }, []);

  // Preload adjacent certificates silently when modal opens/slides (zero blink!)
  useEffect(() => {
    if (selectedIndex === null) return;
    const prevIdx = (selectedIndex - 1 + ALL_CERTS.length) % ALL_CERTS.length;
    const nextIdx = (selectedIndex + 1) % ALL_CERTS.length;
    [selectedIndex, prevIdx, nextIdx].forEach((i) => {
      const src = ALL_CERTS[i].image;
      if (!loadedSrcs[src]) {
        const pre = new window.Image();
        pre.onload = () => markLoaded(src);
        pre.src = src;
      }
    });
  }, [selectedIndex, loadedSrcs, markLoaded]);

  // Keyboard navigation + body scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeModal, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="certifications"
      className="relative py-16 sm:py-20 bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                Verified Credentials
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FAF7F2] tracking-[-0.01em] leading-[1.05]">
              Certifications &amp; CSIRT Hall of Fame
            </h2>
          </div>
          <p className="font-mono text-xs text-neutral-500">
            {CSIRT_CERTS.length} CSIRT · {TECH_CERTS.length} Certifications
          </p>
        </div>

        {/* PART 1: CSIRT Hall of Fame Spotlight Row (4 balanced cards) */}
        <div className="mb-12">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E6AD63]">
              <CredentialMark isCsirt />
              <span>CSIRT Hall of Fame</span>
            </div>
            <span className="font-mono text-[11px] text-neutral-500">
              BSrE · BSSN Signed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CSIRT_CERTS.map((cert, idx) => (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => openById(cert.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                style={{ willChange: "transform, opacity" }}
                className="group text-left rounded-3xl bg-[#141417] border border-white/[0.07] hover:border-[#D99345]/50 transition-colors duration-300 overflow-hidden flex flex-col cursor-pointer"
              >
                {/* HD Certificate Thumbnail */}
                <div className="relative w-full aspect-[16/11] bg-[#1C1C20] overflow-hidden border-b border-white/[0.05]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => markLoaded(cert.image)}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#0D0D0F]/85 border border-white/15 px-2.5 py-1 text-[10px] font-medium text-[#FAF7F2] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    View
                    <ArrowUpRight className="w-3 h-3 text-[#E6AD63]" />
                  </span>
                </div>

                {/* Compact Spotlight Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#E6AD63] truncate">
                        {cert.shortCode}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-500 shrink-0">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="text-[14px] font-medium text-[#FAF7F2] leading-snug group-hover:text-[#E6AD63] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="text-[11px] font-light text-neutral-500 truncate pt-2.5 border-t border-white/[0.05]">
                    {cert.issuer}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* PART 2: Technical Certifications Minimalist Ledger */}
        <div>
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-neutral-300">
              <CredentialMark isCsirt={false} />
              <span>Technical Certifications</span>
            </div>
            <span className="text-xs text-neutral-500 hidden sm:inline">
              Click any row to view certificate
            </span>
          </div>

          <div className="border-y border-white/[0.07] divide-y divide-white/[0.07]">
            {TECH_CERTS.map((cert, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => openById(cert.id)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: "transform, opacity" }}
                  className="group w-full text-left py-5 sm:py-6 px-2 sm:px-4 -mx-2 sm:-mx-4 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-center hover:bg-white/[0.02] transition-colors duration-200 cursor-pointer"
                >
                  {/* Index & Date */}
                  <div className="lg:col-span-2 flex items-center gap-4 font-mono text-xs text-neutral-500">
                    <span className="text-neutral-600 group-hover:text-[#D99345] transition-colors">
                      {num}
                    </span>
                    <span>{cert.date}</span>
                  </div>

                  {/* Credential Code */}
                  <div className="lg:col-span-2 flex items-center gap-2 min-w-0">
                    <CredentialMark isCsirt={false} />
                    <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-neutral-300 truncate">
                      {cert.shortCode}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div className="lg:col-span-6 min-w-0">
                    <h3 className="text-base sm:text-[17px] font-medium text-[#FAF7F2] leading-snug group-hover:text-[#E6AD63] group-hover:translate-x-1 transition-all duration-200">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-[13px] font-light text-neutral-500 truncate">
                      {cert.issuer}
                      {cert.badge ? ` · ${cert.badge}` : ""}
                    </p>
                  </div>

                  {/* View Action */}
                  <div className="lg:col-span-2 flex items-center lg:justify-end gap-1.5 text-xs text-neutral-500 group-hover:text-[#FAF7F2] transition-colors pt-1 lg:pt-0">
                    <span>View</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#E6AD63] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portal-Rendered Smooth Lightbox Modal (stable shell — zero remount blink!) */}
      {selectedCert &&
        createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={closeModal}
            className="fixed inset-0 z-[100] bg-[#08080A]/86 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-[#151519] border border-white/[0.12] p-5 sm:p-7 max-h-[92vh] overflow-y-auto shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
            >
              {/* Header (soft cross-fade without blinking modal shell) */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`meta-${selectedCert.id}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="min-w-0"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#E6AD63] mb-1.5">
                      <CredentialMark
                        isCsirt={selectedCert.category === "CSIRT"}
                      />
                      <span className="font-medium tracking-wider uppercase">
                        {selectedCert.shortCode}
                      </span>
                      <span className="text-neutral-600">·</span>
                      <span className="text-neutral-400">
                        {selectedCert.date}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-2xl font-semibold text-[#FAF7F2] leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-neutral-400">
                      {selectedCert.issuer}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selectedCert.image}
                    target="_blank"
                    rel="noreferrer"
                    title="Open full resolution"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:border-[#D99345]/60 px-3.5 text-xs text-neutral-300 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Full Size</span>
                  </a>
                  <button
                    type="button"
                    aria-label="Close certificate preview"
                    onClick={closeModal}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-neutral-300 hover:text-white hover:border-[#D99345]/60 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Smooth Cross-Slide Image Stage (GPU-composited + touch swipe + zero blink!) */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative w-full h-[54vh] min-h-[260px] max-h-[540px] flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#1E1E24] overflow-hidden mb-5 select-none"
              >
                {!loadedSrcs[selectedCert.image] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#1E1E24] z-0">
                    <div className="h-7 w-7 rounded-full border-2 border-[#D99345]/30 border-t-[#E6AD63] animate-spin" />
                  </div>
                )}

                <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                  <motion.div
                    key={selectedCert.id}
                    custom={direction}
                    variants={SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ willChange: "transform, opacity" }}
                    className="absolute inset-0 flex items-center justify-center p-2 sm:p-3 z-10"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedCert.image}
                      alt={`${selectedCert.title} — ${selectedCert.issuer}`}
                      decoding="async"
                      onLoad={() => markLoaded(selectedCert.image)}
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  aria-label="Previous certificate"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0D0D0F]/75 border border-white/15 text-white hover:bg-[#D99345] hover:text-[#0D0D0F] hover:border-[#D99345] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next certificate"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0D0D0F]/75 border border-white/15 text-white hover:bg-[#D99345] hover:text-[#0D0D0F] hover:border-[#D99345] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Description & Credential ID */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-400">
                <p className="font-light leading-relaxed max-w-2xl">
                  {selectedCert.summary}
                </p>
                <span className="font-mono text-[11px] text-neutral-500 shrink-0">
                  {selectedIndex !== null ? selectedIndex + 1 : 0}/
                  {ALL_CERTS.length} · {selectedCert.credentialId}
                </span>
              </div>
            </motion.div>
          </motion.div>,
          document.body
        )}
    </section>
  );
}
