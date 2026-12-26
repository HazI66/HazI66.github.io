"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const NAME_WORDS = portfolioData.fullName.split(" ");

// 3 tasteful editorial studio lighting moods cycled gently on portrait click
const LIGHTING_MOODS = [
  {
    id: "amber",
    ambient:
      "radial-gradient(circle at 67% 42%, rgba(217, 147, 69, 0.16) 0%, rgba(138, 76, 36, 0.06) 32%, rgba(13, 13, 15, 0) 62%)",
    halo: "linear-gradient(138deg, #E29B4B 0%, #B3612B 44%, rgba(72, 36, 18, 0.32) 72%, rgba(13, 13, 15, 0) 90%)",
    shadow: "0 0 90px -12px rgba(224, 152, 72, 0.28)",
    ring: "rgba(230, 173, 99, 0.55)",
  },
  {
    id: "copper",
    ambient:
      "radial-gradient(circle at 67% 42%, rgba(224, 110, 74, 0.18) 0%, rgba(142, 54, 34, 0.07) 34%, rgba(13, 13, 15, 0) 64%)",
    halo: "linear-gradient(138deg, #E47B52 0%, #9E4229 45%, rgba(68, 26, 20, 0.32) 73%, rgba(13, 13, 15, 0) 90%)",
    shadow: "0 0 95px -10px rgba(224, 110, 74, 0.32)",
    ring: "rgba(234, 140, 108, 0.55)",
  },
  {
    id: "champagne",
    ambient:
      "radial-gradient(circle at 67% 42%, rgba(199, 172, 136, 0.16) 0%, rgba(92, 84, 76, 0.07) 34%, rgba(13, 13, 15, 0) 64%)",
    halo: "linear-gradient(138deg, #D8BE96 0%, #7C6A55 46%, rgba(44, 40, 38, 0.32) 74%, rgba(13, 13, 15, 0) 90%)",
    shadow: "0 0 90px -12px rgba(216, 190, 150, 0.26)",
    ring: "rgba(226, 204, 168, 0.52)",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pulseCount, setPulseCount] = useState(0);
  const [moodIndex, setMoodIndex] = useState(0);

  const mood = LIGHTING_MOODS[moodIndex];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Pure GPU-composited transform parallax (zero layout/blur repaint cost)
  const haloY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const nameX = useTransform(scrollYProgress, [0, 1], [0, -22]);

  const handlePortraitClick = () => {
    setPulseCount((c) => c + 1);
    setMoodIndex((m) => (m + 1) % LIGHTING_MOODS.length);
  };

  let charGlobalIdx = 0;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-0 md:min-h-[min(92vh,880px)] lg:min-h-[min(100svh,920px)] w-full overflow-x-clip bg-[#0D0D0F] flex flex-col justify-between pt-24 sm:pt-28"
    >
      {/* Dynamic cross-fading ambient background aura */}
      <motion.div
        key={mood.id}
        aria-hidden="true"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        style={{ background: mood.ambient }}
      />

      {/* Main Editorial Stage */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-6 sm:px-10 lg:px-14 flex flex-col justify-end md:justify-between">
        {/* Middle Editorial Grid (md: side-by-side so 980px Desktop Mode on phone stays balanced!) */}
        <div className="relative md:flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-0 pt-4">
          {/* Left Minimalist Editorial Statement */}
          <motion.div
            style={{ y: textY, willChange: "transform" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 z-20 md:pb-20 lg:pb-24"
          >
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99345] inline-block" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
                {portfolioData.eyebrow}
              </span>
            </div>

            <h1 className="font-display font-bold uppercase leading-[1.02] tracking-[-0.01em] text-[clamp(2.65rem,5.6vw,4.9rem)] select-none">
              <span className="block">
                <span className="text-[#FAF7F2]">
                  {portfolioData.heroHeadline.highlight}
                </span>{" "}
                <span className="text-[#56534F]">
                  {portfolioData.heroHeadline.line1Rest}
                </span>
              </span>
              <span className="block text-[#56534F]">
                {portfolioData.heroHeadline.line2}
              </span>
              <span className="block text-[#56534F]">
                {portfolioData.heroHeadline.line3}
              </span>
            </h1>

            <p className="mt-6 max-w-sm text-sm font-light text-neutral-400 leading-relaxed">
              Universitas Sriwijaya · Network defense, certified blue &amp;
              routing practitioner, and responsible vulnerability researcher.
            </p>
          </motion.div>

          {/* Right Portrait Framed in Interactive Editorial Halo */}
          <div className="md:col-span-6 relative flex items-end justify-center md:justify-end min-h-[340px] sm:min-h-[420px] md:min-h-[460px] lg:min-h-[560px] md:self-end">
            {/* Expanding Elegant Concentric Ripple Rings on Click */}
            <AnimatePresence>
              {pulseCount > 0 && (
                <div
                  key={pulseCount}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[5%] sm:top-[3%] lg:top-[1%] left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[4%] lg:right-[6%] w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] md:w-[380px] md:h-[380px] lg:w-[470px] lg:h-[470px] flex items-center justify-center"
                >
                  <motion.span
                    initial={{ scale: 0.92, opacity: 0.8 }}
                    animate={{ scale: 1.38, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      borderColor: mood.ring,
                      willChange: "transform, opacity",
                    }}
                    className="absolute inset-0 rounded-full border"
                  />
                  <motion.span
                    initial={{ scale: 0.88, opacity: 0.55 }}
                    animate={{ scale: 1.62, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 1.35,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      borderColor: mood.ring,
                      willChange: "transform, opacity",
                    }}
                    className="absolute inset-0 rounded-full border"
                  />
                  {/* Brief warm radial flash */}
                  <motion.span
                    initial={{ scale: 0.9, opacity: 0.35 }}
                    animate={{ scale: 1.25, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                    style={{
                      background: `radial-gradient(circle, ${mood.ring} 0%, transparent 65%)`,
                      willChange: "transform, opacity",
                    }}
                    className="absolute inset-0 rounded-full"
                  />
                </div>
              )}
            </AnimatePresence>

            {/* Interactive Signature Circle Gradient Halo */}
            <motion.div
              style={{ y: haloY, willChange: "transform" }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute top-[5%] sm:top-[3%] lg:top-[1%] left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[4%] lg:right-[6%] w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] md:w-[380px] md:h-[380px] lg:w-[470px] lg:h-[470px] rounded-full"
            >
              <motion.div
                key={`halo-${pulseCount}`}
                initial={
                  pulseCount > 0
                    ? { scale: 0.96, rotate: -14 }
                    : { scale: 1, rotate: 0 }
                }
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 18,
                }}
                className="w-full h-full rounded-full transition-[background,box-shadow] duration-700"
                style={{
                  background: mood.halo,
                  boxShadow: mood.shadow,
                }}
              />
            </motion.div>

            {/* Clickable Color-Graded Cutout Portrait with Spring Reaction */}
            <motion.div
              style={{ y: portraitY, willChange: "transform" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-[280px] sm:w-[350px] md:w-[370px] lg:w-[455px] md:mr-[3%] lg:mr-[5%] aspect-[1086/1124] select-none"
            >
              <motion.button
                type="button"
                onClick={handlePortraitClick}
                aria-label="Interact with portrait lighting"
                whileHover={{ scale: 1.018 }}
                whileTap={{ scale: 0.985 }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 22,
                }}
                style={{ willChange: "transform" }}
                className="group relative w-full h-full block cursor-pointer focus:outline-none"
              >
                <Image
                  src={portfolioData.portraitImage}
                  alt={`${portfolioData.shortName} — Universitas Sriwijaya Cybersecurity Portrait`}
                  fill
                  preload
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain object-bottom"
                />
                {/* Silky bottom dissolve into obsidian canvas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/65 to-transparent"
                />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Sculptural Name — Kinetic Per-Letter Spring Reveal + Zero Clipping */}
        <div className="relative z-30 -mt-8 sm:-mt-12 md:-mt-16 lg:-mt-20 pt-3 pb-7 sm:pb-9">
          <motion.div
            style={{ x: nameX, willChange: "transform" }}
            aria-label={portfolioData.fullName}
            className="w-full flex flex-wrap items-baseline justify-center md:justify-start gap-x-[0.26em] font-display font-extrabold uppercase text-[#FAF7F2] tracking-[0.01em] leading-[1.06] text-[clamp(2.35rem,8.2vw,8.1rem)] select-none"
          >
            {NAME_WORDS.map((word, wIdx) => (
              <span key={wIdx} className="inline-flex whitespace-nowrap">
                {word.split("").map((char) => {
                  const idx = charGlobalIdx++;
                  const isAccentWord = wIdx === 1;
                  return (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, y: 34, rotateX: -28 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 290,
                        damping: 24,
                        delay: 0.14 + idx * 0.032,
                      }}
                      whileHover={{
                        y: -7,
                        color: "#E6AD63",
                        transition: {
                          type: "spring",
                          stiffness: 460,
                          damping: 20,
                        },
                      }}
                      style={{
                        willChange: "transform, opacity",
                        display: "inline-block",
                      }}
                      className={`cursor-default ${
                        isAccentWord ? "text-[#F0ECE6]" : "text-[#FAF7F2]"
                      }`}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
