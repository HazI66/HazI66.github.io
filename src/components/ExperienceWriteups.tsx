"use client";

import { motion } from "framer-motion";
import { portfolioData, type ExperienceItem } from "@/data/portfolio";

function TimelineRow({ item, idx }: { item: ExperienceItem; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: idx * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
    >
      <p className="lg:col-span-2 font-mono text-xs text-neutral-500 lg:pt-1">
        {item.period}
      </p>

      <div className="lg:col-span-5 flex items-start gap-4">
        {item.logo ? (
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/[0.09] ${
              item.logo.includes("xcode") ? "p-1" : "p-1.5"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.logo}
              alt={item.organization}
              className="h-full w-full object-contain"
            />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D99345]/10 border border-[#D99345]/25 text-[#E6AD63]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2.75L19.5 5.8V11.6C19.5 16.4 16.28 20.15 12 21.5C7.72 20.15 4.5 16.4 4.5 11.6V5.8L12 2.75Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M9.2 12.1L11.15 14.05L15.1 9.95"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}

        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-medium text-[#FAF7F2] leading-snug">
            {item.role}
          </h3>
          <p className="mt-1 text-sm text-neutral-400">{item.organization}</p>
          <p className="mt-0.5 text-xs text-neutral-500">{item.location}</p>
        </div>
      </div>

      <p className="lg:col-span-5 text-sm font-light text-neutral-400 leading-relaxed lg:pt-0.5">
        {item.description}
      </p>
    </motion.div>
  );
}

export default function ExperienceWriteups() {
  return (
    <section className="relative py-16 sm:py-20 bg-[#0D0D0F]">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-16 sm:space-y-20">
        {/* EXPERIENCE */}
        <div id="experience">
          <div className="mb-9">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                Career &amp; Research
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FAF7F2] tracking-[-0.01em] leading-[1.05]">
              Experience
            </h2>
          </div>

          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {portfolioData.experience.map((item, idx) => (
              <TimelineRow key={item.role} item={item} idx={idx} />
            ))}
          </div>
        </div>

        {/* EDUCATION */}
        <div id="education">
          <div className="mb-9">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                Academic
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FAF7F2] tracking-[-0.01em] leading-[1.05]">
              Education
            </h2>
          </div>

          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {portfolioData.education.map((item, idx) => (
              <TimelineRow key={item.role} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
