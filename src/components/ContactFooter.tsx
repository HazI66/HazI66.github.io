"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import CvModalButton from "@/components/CvModalButton";
import { portfolioData } from "@/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0A0A0C] border-t border-white/[0.06] pt-20 pb-12"
    >
      {/* Pure radial ambient bottom glow (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 105%, rgba(217, 147, 69, 0.14) 0%, rgba(10, 10, 12, 0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/[0.06]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                Contact
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-5xl sm:text-6xl lg:text-[5.2rem] leading-[1.0] tracking-[-0.015em]">
              <span className="text-[#FAF7F2] block">LET&apos;S BUILD</span>
              <span className="text-[#56534F] block">
                SOMETHING <span className="text-[#D99345]">SECURE.</span>
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <motion.a
              href={`mailto:${portfolioData.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E4A455] to-[#CD7C35] text-[#0D0D0F] pl-6 pr-2.5 py-2.5 shadow-[0_12px_32px_rgba(217,147,69,0.24)]"
            >
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                Send Email
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0D0F]/15">
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D99345]/50 px-5 py-3 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#E6AD63]" />
                  <span className="text-[#E6AD63]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{portfolioData.email}</span>
                </>
              )}
            </motion.button>

            <CvModalButton variant="pill" />
          </div>
        </div>

        {/* Quiet Single-Line Footer */}
        <div className="pt-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-neutral-500">
          <p>
            © 2026{" "}
            <span className="text-neutral-300">{portfolioData.shortName}</span>{" "}
            · Computer Systems &apos;24, UNSRI
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {portfolioData.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E6AD63] transition-colors"
              >
                <SocialIcon name={s.label} className="w-3.5 h-3.5" />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
