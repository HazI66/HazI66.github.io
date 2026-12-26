"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import StackIcon from "@/components/StackIcon";
import CvModalButton from "@/components/CvModalButton";
import { portfolioData } from "@/data/portfolio";

export default function BentoAbout() {
  const [wibTime, setWibTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: portfolioData.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(`${formatted} WIB`);
      } catch {
        setWibTime("WIB");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="relative py-16 sm:py-20 bg-[#0D0D0F]">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {/* Quiet Section Intro */}
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99345]" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
              About
            </span>
          </div>
          <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FAF7F2] tracking-[-0.01em] leading-[1.05]">
            {portfolioData.about.title}
          </h2>
        </div>

        {/* Calm, Airy 3-Card Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Narrative & Minimalist Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-3xl bg-[#141417] border border-white/[0.06] p-8 sm:p-11 flex flex-col justify-between gap-10"
          >
            <p className="text-base sm:text-[17px] font-light text-neutral-300 leading-[1.85]">
              {portfolioData.about.bio}
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.06] text-center">
              {portfolioData.about.highlights.map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#FAF7F2] leading-none">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs text-neutral-500">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Presence, Location & Quiet Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-3xl bg-[#141417] border border-white/[0.06] p-8 sm:p-11 flex flex-col justify-between gap-9"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#D99345]/10 border border-[#D99345]/25 px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E6AD63] animate-pulse" />
                <span className="text-[11px] font-medium tracking-[0.12em] text-[#E6AD63]">
                  {portfolioData.status}
                </span>
              </div>

              <div className="pt-2 space-y-1">
                <p className="text-sm text-neutral-200">{portfolioData.location}</p>
                <p className="text-xs font-mono text-neutral-500">{wibTime}</p>
              </div>
            </div>

            <div className="space-y-2.5 pt-6 border-t border-white/[0.06]">
              {portfolioData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-2.5 text-sm text-neutral-300 hover:text-[#E6AD63] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <SocialIcon
                      name={social.label}
                      className="w-4 h-4 text-neutral-400 group-hover:text-[#E6AD63] transition-colors"
                    />
                    <span>{social.label}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-[#E6AD63] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
              <CvModalButton variant="row" />
            </div>
          </motion.div>

          {/* Card 3: Sleek Monochrome Brand SVG Icons + Small Labels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-12 rounded-3xl bg-[#141417] border border-white/[0.06] p-8 sm:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-10">
              {portfolioData.arsenal.map((group) => (
                <div key={group.group}>
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D99345] mb-4">
                    {group.group}
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-4">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="group/icon inline-flex items-center gap-2 text-neutral-400 hover:text-[#FAF7F2] transition-colors duration-200 cursor-default"
                      >
                        <StackIcon
                          name={item}
                          className="w-[18px] h-[18px] text-neutral-400 group-hover/icon:text-[#E6AD63] transition-colors duration-200 shrink-0"
                        />
                        <span className="text-xs font-normal tracking-[0.01em]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
