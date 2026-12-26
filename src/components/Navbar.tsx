"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "works", label: "Works", href: "#works" },
  { id: "certifications", label: "Certs", href: "#certifications" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isFloating, setIsFloating] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastScrollY = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // GPU-friendly scroll direction & floating state (no layout reads)
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = lastScrollY.current;
    const floatingNow = latest > 48;
    if (floatingNow !== isFloating) setIsFloating(floatingNow);

    // Subtle smart hide on fast downward scroll, instant reveal on upward scroll
    if (latest > 260 && latest - prev > 8 && !mobileOpen) {
      if (!hidden) setHidden(true);
    } else if (prev - latest > 4 || latest <= 120) {
      if (hidden) setHidden(false);
    }

    lastScrollY.current = latest;
  });

  // Lightweight IntersectionObserver to track active section (zero scroll jank)
  useEffect(() => {
    const sectionIds = [
      "top",
      "about",
      "works",
      "certifications",
      "experience",
      "contact",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === "top" ? "" : entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const highlightedId = hoveredLink ?? activeSection;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 340,
        damping: 32,
        mass: 0.7,
      }}
      style={{ willChange: "transform, opacity" }}
      className="fixed top-0 inset-x-0 z-50 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-5"
    >
      {/* Dynamic Floating Glass Capsule */}
      <div
        className={`pointer-events-auto relative mx-auto transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFloating
            ? "max-w-[920px] rounded-full bg-[#131316]/85 backdrop-blur-md border border-white/[0.09] shadow-[0_12px_36px_rgba(0,0,0,0.45)] px-5 sm:px-6 py-2.5"
            : "max-w-[1320px] rounded-full bg-transparent border border-transparent px-2 sm:px-6 py-2.5"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="group font-display text-2xl sm:text-[26px] font-bold tracking-[0.06em] uppercase text-[#F7F5F2] leading-none select-none flex items-center"
          >
            <span>{portfolioData.brand.prefix}</span>
            <span className="text-[#D99345] transition-transform duration-300 group-hover:scale-110 inline-block">
              {portfolioData.brand.accent}
            </span>
            <span>{portfolioData.brand.suffix}</span>
            <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#D99345] transition-transform duration-300 group-hover:scale-125" />
          </a>

          {/* Center Dynamic Gliding Nav Pill */}
          <nav
            onMouseLeave={() => setHoveredLink(null)}
            className="isolate hidden md:flex items-center gap-1 rounded-full bg-white/[0.025] border border-white/[0.05] p-1"
          >
            {navLinks.map((link) => {
              const isHighlighted = highlightedId === link.id;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  className={`relative px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 rounded-full ${
                    isHighlighted || isActive
                      ? "text-[#FAF7F2]"
                      : "text-neutral-400 hover:text-[#FAF7F2]"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-glide-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                        mass: 0.6,
                      }}
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-[#D99345]/25 z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1 w-1 rounded-full bg-[#D99345]" />
                    )}
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Pill CTA */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 450, damping: 26 }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D99345]/50 hover:bg-white/[0.06] pl-1.5 pr-4 py-1.5 transition-colors duration-200"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#D99345] group-hover:bg-[#E6AD63] text-[#0D0D0F] transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#F7F5F2] uppercase">
                Let&apos;s Talk
              </span>
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] text-neutral-200 hover:border-[#D99345]/60 transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* GPU-Accelerated Scroll Progress Hairline (only visible when floating) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-7 bottom-0 h-[1.5px] overflow-hidden rounded-full transition-opacity duration-300 ${
            isFloating ? "opacity-100" : "opacity-0"
          }`}
        >
          <motion.div
            style={{
              scaleX: smoothProgress,
              transformOrigin: "0% 50%",
              willChange: "transform",
            }}
            className="h-full w-full bg-gradient-to-r from-[#D99345]/40 via-[#E6AD63] to-[#D99345]"
          />
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            style={{ willChange: "transform, opacity" }}
            className="pointer-events-auto md:hidden mx-auto mt-2.5 max-w-[920px] rounded-3xl bg-[#131316]/95 backdrop-blur-md border border-white/[0.09] px-6 py-5 shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                  className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                    activeSection === link.id
                      ? "bg-white/[0.06] text-[#E6AD63]"
                      : "text-neutral-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
