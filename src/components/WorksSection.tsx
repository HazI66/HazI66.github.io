"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Networking",
  "AI & Data",
  "Systems",
];

export default function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectItem["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="works" className="relative py-16 sm:py-20 bg-[#0D0D0F]">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Clean Header + Gliding Pill Filter */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
                Selected Works
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FAF7F2] tracking-[-0.01em] leading-[1.05]">
              Projects &amp; Labs
            </h2>
          </div>

          <div className="isolate inline-flex flex-nowrap items-center gap-0.5 sm:gap-1 rounded-full bg-white/[0.03] border border-white/[0.06] p-1 w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#0D0D0F] font-medium"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="works-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#D99345] z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Smooth GPU-only 2-Column Editorial Cards (Zero blur-3xl overhead) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.a
                key={project.id}
                layout="position"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                style={{ willChange: "transform, opacity" }}
                className="group rounded-3xl bg-[#141417] border border-white/[0.06] hover:border-[#D99345]/35 transition-colors duration-300 overflow-hidden flex flex-col"
              >
                {/* Pure radial-gradient ambient canvas (0 GPU blur passes) */}
                <div className="relative h-52 sm:h-60 overflow-hidden p-8 flex flex-col justify-between bg-gradient-to-br from-[#1B1917] via-[#131214] to-[#0F0F11]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(circle at 88% 14%, rgba(226, 155, 75, 0.22) 0%, rgba(168, 86, 36, 0.05) 38%, rgba(15, 15, 17, 0) 68%)",
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between text-xs text-neutral-500">
                    <span className="font-mono">
                      {project.number} · {project.category}
                    </span>
                    <span className="font-mono">{project.year}</span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#FAF7F2] leading-[1.05] group-hover:text-[#E6AD63] transition-colors duration-200">
                      {project.title}
                    </h3>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-300 group-hover:bg-[#D99345] group-hover:border-[#D99345] group-hover:text-[#0D0D0F] transition-colors duration-200 shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>

                {/* Clean Minimalist Description & Stack */}
                <div className="p-8 flex-1 flex flex-col justify-between gap-6">
                  <p className="text-sm font-light text-neutral-400 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full px-3 py-1 text-[11px] bg-white/[0.04] text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
