"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function CvModalButton({
  variant = "pill",
}: {
  variant?: "pill" | "row";
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {variant === "row" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group w-full flex items-center justify-between py-2.5 text-sm text-neutral-300 hover:text-[#E6AD63] transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-3">
            <FileText className="w-4 h-4 text-neutral-400 group-hover:text-[#E6AD63] transition-colors" />
            <span>Resume / CV</span>
          </span>
          <span className="text-[11px] font-mono text-neutral-500 group-hover:text-[#E6AD63] transition-colors">
            Preview ↗
          </span>
        </button>
      ) : (
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D99345]/50 px-5 py-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-[#D99345]" />
          <span>View CV</span>
        </motion.button>
      )}

      {open &&
        createPortal(
          <AnimatePresence>
            <motion.div
              key="cv-modal"
              role="dialog"
              aria-modal="true"
              aria-label="CV Preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[100] bg-[#08080A]/86 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl h-[88vh] rounded-3xl bg-[#151519] border border-white/[0.12] p-4 sm:p-6 flex flex-col gap-4 shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
              >
                {/* Header Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#E6AD63] font-medium tracking-wider uppercase">
                      Curriculum Vitae
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-[#FAF7F2]">
                      {portfolioData.shortName} — CV (PDF)
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={portfolioData.cvUrl}
                      download="Haziratul-Qudsi-CV.pdf"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#D99345] hover:bg-[#E6AD63] text-[#0D0D0F] px-4 text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                    <a
                      href={portfolioData.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Open in new tab"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:border-[#D99345]/60 px-3.5 text-xs text-neutral-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Open</span>
                    </a>
                    <button
                      type="button"
                      aria-label="Close CV preview"
                      onClick={() => setOpen(false)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-neutral-300 hover:text-white hover:border-[#D99345]/60 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Embedded PDF Preview */}
                <div className="flex-1 w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#24242A]">
                  <iframe
                    src={`${portfolioData.cvUrl}#view=FitH`}
                    title="Haziratul Qudsi CV Preview"
                    className="w-full h-full border-0"
                  />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
