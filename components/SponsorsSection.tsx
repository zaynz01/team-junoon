"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { tiers } from "@/content/tiers";

// Minimal F1 car silhouette — same as Engineering but single-color red stroke
const CarSilhouetteBg = () => (
  <svg viewBox="0 0 700 340" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
    <g fill="none" stroke="rgba(220,38,38,0.06)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M 40 160 L 40 180 L 140 185 L 140 155 Z" />
      <path d="M 140 160 L 200 155 L 200 185 L 140 180 Z" />
      <line x1="175" y1="162" x2="225" y2="138" />
      <line x1="175" y1="178" x2="225" y2="202" />
      <rect x="208" y="120" width="32" height="100" rx="6" />
      <path d="M 200 145 L 490 135 L 500 155 L 500 185 L 490 205 L 200 195 Z" />
      <ellipse cx="310" cy="170" rx="42" ry="22" />
      <path d="M 275 150 C 285 135 335 135 345 150" />
      <path d="M 355 145 L 380 128 L 400 128 L 410 145" />
      <line x1="390" y1="128" x2="390" y2="105" />
      <rect x="450" y="114" width="38" height="112" rx="6" />
      <path d="M 530 130 L 660 125 L 660 155 L 530 160 Z" />
      <path d="M 535 160 L 655 155 L 655 175 L 535 180 Z" />
      <rect x="654" y="122" width="8" height="56" rx="1" />
    </g>
  </svg>
);

export default function SponsorsSection() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const renderCTA = () => (
    <button
      onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
      className="group relative block h-[54px] w-full max-w-[280px] rounded-full bg-black/40 backdrop-blur-2xl border-t border-white/[0.22] border-l border-white/[0.08] border-r border-white/[0.06] border-b border-white/[0.02] shadow-[0_15px_35px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.15)] overflow-hidden cursor-pointer mt-10 tactile-press"
    >
      <div className="absolute right-[3px] top-[3px] bottom-[3px] w-[46px] rounded-full bg-red-600 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-6px)]" />
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <span className="font-[family-name:var(--font-heading)] font-semibold tracking-[0.25em] pl-[0.25em] text-[11px] uppercase text-white">
          Become A Partner
        </span>
      </div>
      <div className="absolute right-[3px] top-[3px] z-10 w-[46px] h-[46px] flex items-center justify-center rounded-full pointer-events-none">
        <ArrowUpRight size={15} strokeWidth={2} className="text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
      </div>
    </button>
  );

  return (
    <section id="sponsors" className="relative overflow-hidden" style={{ background: "#050507" }}>

      {/* Blueprint grid — colder than Engineering, matches section personality */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
      }} />

      {/* Amber warmth — bottom right, radiates up from race atmosphere */}
      <div className="absolute bottom-0 right-0 pointer-events-none z-0" style={{
        width: "50vw", height: "60vh",
        background: "radial-gradient(ellipse at 100% 100%, rgba(180,83,9,0.06) 0%, transparent 55%)",
      }} />

      <div ref={ref} className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 py-28">

        {/* Section label */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-[family-name:var(--font-data)] text-[10px] text-red-600 tracking-[0.4em]">04</span>
          <div className="flex-1 h-px bg-zinc-800" />
          <span className="font-[family-name:var(--font-heading)] text-[10px] text-zinc-500 tracking-[0.4em] uppercase">Partnerships</span>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 xl:gap-24 items-start">

          {/* LEFT: Headline */}
          <div className="xl:col-span-5 xl:sticky xl:top-28">

            {/* Race number + vertical rule — the brand anchor */}
            <div className="flex items-start gap-5 mb-8">
              <div className="flex flex-col items-center gap-0">
                <div className="w-px h-16" style={{ background: "linear-gradient(to bottom, transparent, #dc2626)" }} />
                <span
                  className="font-[family-name:var(--font-display)] font-black text-transparent select-none"
                  style={{ WebkitTextStroke: "1px rgba(220,38,38,0.2)", fontSize: "clamp(4rem,8vw,6rem)", lineHeight: 1, letterSpacing: "-0.05em" }}
                >
                  27
                </span>
              </div>
              <motion.h2
                initial={prefersReduced ? false : { opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-[family-name:var(--font-display)] font-black uppercase flex flex-col tracking-tighter leading-[0.85] select-none"
                style={{ fontSize: "clamp(3.5rem,7vw,7rem)" }}
              >
                <span className="text-white">FUEL</span>
                <span className="text-white">THE</span>
                <div className="flex">
                  <span className="text-transparent" style={{ WebkitTextStroke: "2px #dc2626" }}>OBSESSION</span>
                  <span className="text-red-600">.</span>
                </div>
              </motion.h2>
            </div>

            {/* Car silhouette — behind the copy, at very low opacity */}
            <div className="relative -mx-4 overflow-hidden" style={{ height: "120px" }}>
              <div className="absolute inset-0 opacity-60">
                <CarSilhouetteBg />
              </div>
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-[family-name:var(--font-body)] text-zinc-400 font-light leading-relaxed text-sm max-w-sm"
            >
              Your brand on a national stage. Your investment directly funds chassis manufacturing,
              competition entry, and operations — while backing Pakistan&apos;s next generation of engineers.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              {renderCTA()}
            </motion.div>
          </div>

          {/* RIGHT: Tier cards (1 Featured Hero + 2 Split Grid) */}
          <div className="xl:col-span-7 flex flex-col gap-6">

            {/* FOUNDING PARTNER: HIGHBROW COLLEGE (INSTITUTIONAL FOUNDATION PLATE) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative overflow-hidden flex flex-col p-6 sm:p-7 bg-gradient-to-br from-[#12131d]/90 via-[#0a0c14]/95 to-[#05060a]/98 backdrop-blur-2xl border-t border-amber-400/40 border-l border-amber-500/20 border-r border-white/10 border-b border-white/5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),inset_0_1px_1px_0_rgba(251,191,36,0.18)]"
            >
              {/* Corner brackets in academic gold */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-400/60" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-400/60" />
              <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_80%_0%,rgba(245,158,11,0.12)_0%,transparent_60%)]" />

              <div className="flex flex-wrap justify-between items-center gap-3 mb-4 z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]" />
                  <span className="font-[family-name:var(--font-data)] text-[10px] tracking-widest font-bold text-amber-300 uppercase">
                    Official Founding Partner // Institutional Patron
                  </span>
                </div>
                <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.2em] px-2.5 py-1 uppercase font-bold border border-amber-500/40 bg-amber-950/30 text-amber-300">
                  Confirmed Foundation
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10 mb-3">
                <div className="flex flex-col gap-1.5">
                  <Image
                    src="/sponsors/hc-logo-yellow.png"
                    alt="Highbrow College"
                    width={220}
                    height={72}
                    className="h-11 sm:h-12 w-auto object-contain object-left"
                    unoptimized
                  />
                  <div className="font-[family-name:var(--font-heading)] text-xs text-amber-400/90 font-medium tracking-wider uppercase">
                    Karachi Campus · Academic &amp; Prototyping Foundation
                  </div>
                </div>
                <a
                  href="https://highbrow.edu.pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-center inline-flex items-center gap-1.5 font-[family-name:var(--font-data)] text-[11px] text-zinc-300 hover:text-white tracking-wider uppercase py-1.5 px-3 border border-white/10 hover:border-amber-400/50 bg-black/40 transition-colors shrink-0"
                >
                  <span>highbrow.edu.pk</span>
                  <ArrowUpRight size={12} className="text-amber-400" />
                </a>
              </div>

              <p className="font-[family-name:var(--font-body)] text-xs sm:text-[13px] text-zinc-300 font-light leading-relaxed z-10 mt-2 mb-4">
                Highbrow College provided the foundational seed funding, advanced workshop facilities, and institutional patronage that launched Team Junoon from an ambitious campus concept into Pakistan&apos;s elite student motorsport constructor.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 z-10 pt-3 border-t border-white/[0.08] font-[family-name:var(--font-data)] text-[10px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>Seed Patron</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>Workshop Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>800+ Student Base</span>
                </div>
              </div>
            </motion.div>

            {/* OFFICIAL BUILD PARTNER: TAG EDUCATORS (IN-KIND MANUFACTURING PLATE) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="group relative overflow-hidden flex flex-col p-6 sm:p-7 bg-gradient-to-br from-[#141020]/90 via-[#0a0914]/95 to-[#05060a]/98 backdrop-blur-2xl border-t border-purple-400/40 border-l border-purple-500/20 border-r border-white/10 border-b border-white/5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),inset_0_1px_1px_0_rgba(192,132,252,0.18)]"
            >
              {/* Corner brackets in TAG violet */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-purple-400/60" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-purple-400/60" />
              <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_80%_0%,rgba(168,85,247,0.14)_0%,transparent_60%)]" />

              <div className="flex flex-wrap justify-between items-center gap-3 mb-4 z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.7)]" />
                  <span className="font-[family-name:var(--font-data)] text-[10px] tracking-widest font-bold text-purple-300 uppercase">
                    Official Build Partner // In-Kind Manufacturing
                  </span>
                </div>
                <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.2em] px-2.5 py-1 uppercase font-bold border border-purple-500/40 bg-purple-950/30 text-purple-300">
                  Confirmed Partner
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10 mb-3">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1 shadow-[0_0_24px_rgba(168,85,247,0.22)] border border-white/20 overflow-hidden shrink-0 flex items-center justify-center">
                    <Image
                      src="/sponsors/tag-educators-logo.png"
                      alt="TAG Educators"
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] font-black uppercase text-white tracking-tight text-2xl sm:text-3xl">
                      TAG Educators
                    </h3>
                    <div className="font-[family-name:var(--font-heading)] text-xs text-purple-300/90 font-medium tracking-wider uppercase mt-0.5">
                      The Ark Global Educators · Cambridge IGCSE, O &amp; A Level
                    </div>
                  </div>
                </div>
                <a
                  href="https://tageducators.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-center inline-flex items-center gap-1.5 font-[family-name:var(--font-data)] text-[11px] text-zinc-300 hover:text-white tracking-wider uppercase py-1.5 px-3 border border-white/10 hover:border-purple-400/50 bg-black/40 transition-colors shrink-0"
                >
                  <span>tageducators.com</span>
                  <ArrowUpRight size={12} className="text-purple-400" />
                </a>
              </div>

              <p className="font-[family-name:var(--font-body)] text-xs sm:text-[13px] text-zinc-300 font-light leading-relaxed z-10 mt-1 mb-4">
                TAG Educators is our Official Build Partner—fully funding and manufacturing both our main and backup CNC-machined Formula 1 cars out of pocket as in-kind support, alongside their live online Cambridge tutoring platform.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 z-10 pt-3 border-t border-white/[0.08] font-[family-name:var(--font-data)] text-[10px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>Main &amp; Backup Cars</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>Full In-Kind Build</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>Cambridge EdTech</span>
                </div>
              </div>
            </motion.div>

            {/* SEPARATOR: OPEN COMMERCIAL TIERS */}
            <div className="flex items-center gap-4 my-1">
              <span className="font-[family-name:var(--font-data)] text-[9px] text-zinc-500 tracking-[0.3em] uppercase">
                Open Commercial Tiers // 2027 Campaign
              </span>
              <div className="flex-1 h-px bg-zinc-800" />
            </div>

            {/* TIER 01: TITLE PARTNER (HERO FULL-WIDTH) */}
            {tiers[0] && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group relative overflow-hidden flex flex-col p-7 sm:p-9 liquid-glass-red transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-600" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-600" />
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.15) 0%, transparent 70%)" }} />

                <div className="flex flex-wrap justify-between items-center gap-3 mb-6 z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                    <span className="font-[family-name:var(--font-data)] text-[10px] tracking-widest font-bold text-red-400">
                      TIER 01 // 1 SPOT AVAILABLE
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.2em] px-2.5 py-1 uppercase font-bold border border-red-600/60 bg-red-950/40 text-red-400">
                    100% CATEGORY LOCK
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 z-10 mb-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] font-bold uppercase text-white tracking-tight text-3xl sm:text-4xl group-hover:text-red-400 transition-colors">
                      {tiers[0].name}
                    </h3>
                    <div className="font-[family-name:var(--font-heading)] text-xs text-red-400 font-semibold tracking-wider uppercase mt-0.5">
                      {tiers[0].tagline} · {tiers[0].placementSummary}
                    </div>
                  </div>
                  <div className="font-[family-name:var(--font-display)] font-black text-white text-3xl sm:text-4xl tracking-tight text-red-500">
                    ₨ {tiers[0].pricePkr.toLocaleString()}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 z-10 mt-2 pt-4 border-t border-red-600/20">
                  {tiers[0].deliverables.map((item, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mt-1.5" />
                      <div>
                        <span className="font-[family-name:var(--font-heading)] text-xs text-white uppercase font-bold tracking-wider block">
                          {item.title}
                        </span>
                        <span className="font-[family-name:var(--font-body)] text-[11px] text-zinc-400 font-light leading-snug">
                          {item.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TIERS 02 & 03: GOLD & SILVER PARTNERS (2-COLUMN GRID) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tiers.slice(1).map((tier, idx) => {
                const isGold = tier.id === "02";
                return (
                  <motion.div
                    key={tier.name}
                    initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                    className={`group relative overflow-hidden flex flex-col p-6 sm:p-7 liquid-glass transition-all duration-300 ${
                      isGold
                        ? "hover:border-amber-400/40 hover:shadow-[0_20px_50px_rgba(245,158,11,0.15)]"
                        : "hover:border-zinc-400/50 hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)]"
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-zinc-600 group-hover:border-red-600 transition-colors" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-zinc-600 group-hover:border-red-600 transition-colors" />

                    <div className="flex justify-between items-center mb-6 z-10">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            isGold ? "bg-amber-500/90" : "bg-zinc-400"
                          }`}
                        />
                        <span className="font-[family-name:var(--font-data)] text-[10px] tracking-widest font-bold text-zinc-400 group-hover:text-white transition-colors">
                          TIER {tier.id} // {tier.slots} SPOTS
                        </span>
                      </div>

                      <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.2em] px-2.5 py-1 uppercase font-bold border border-zinc-700 bg-zinc-900/90 text-zinc-300 group-hover:border-zinc-500 group-hover:text-white transition-colors">
                        {tier.categoryExclusive ? "CATEGORY EXCLUSIVE" : "OPEN"}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 z-10 mb-2">
                      <h3 className="font-[family-name:var(--font-display)] font-bold uppercase text-white tracking-tight text-2xl group-hover:text-red-400 transition-colors">
                        {tier.name}
                      </h3>
                      <div className="font-[family-name:var(--font-display)] font-black text-xl text-white tracking-tight">
                        ₨ {tier.pricePkr.toLocaleString()}
                      </div>
                    </div>

                    <div className="font-[family-name:var(--font-heading)] text-[11px] text-zinc-400 font-semibold tracking-wider uppercase mb-5 z-10">
                      {tier.placementSummary}
                    </div>

                    <ul className="flex flex-col gap-3 z-10 mt-auto">
                      {tier.deliverables.slice(0, 4).map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-600/70 shrink-0 mt-1" />
                          <div>
                            <span className="font-[family-name:var(--font-heading)] text-xs text-zinc-200 uppercase font-medium tracking-wide block">
                              {item.title}
                            </span>
                            <span className="font-[family-name:var(--font-body)] text-[10.5px] text-zinc-400 font-light leading-snug">
                              {item.description}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

        {/* EXECUTIVE SPONSORSHIP PROPOSAL COMMAND CENTER */}
        <motion.div
          id="partnership-dossier"
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-14 p-7 sm:p-9 bg-[#06070b]/90 backdrop-blur-2xl border-t border-red-500/40 border-l border-red-600/25 border-r border-white/[0.05] border-b border-white/[0.02] shadow-[0_30px_60px_-15px_rgba(220,38,38,0.2),inset_0_1px_0_rgba(255,255,255,0.12)] relative overflow-hidden"
        >
          {/* Corner tick marks */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-600" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-600" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-zinc-700" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-zinc-700" />

          {/* Ambient red back-glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="font-[family-name:var(--font-data)] text-[10px] text-red-500 font-bold tracking-[0.3em] uppercase">
                  Official Partnership Proposal // 2027 Campaign
                </span>
                <span className="font-[family-name:var(--font-data)] text-[9px] text-zinc-500 uppercase tracking-widest hidden sm:inline">
                  HB-COMM // 5-Page Briefing
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] font-black uppercase text-white tracking-tight text-2xl sm:text-3xl leading-tight">
                Review Or Download The Complete Sponsorship Proposal.
              </h3>

              <p className="font-[family-name:var(--font-body)] text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                Full enterprise commercial briefing: verified audience analytics (180K+ views), 4 tangible branding deliverables, technical CAD car placements, and our transparent ₨ 150,000 campaign budget allocation, anchored by Founding Partner Highbrow College.
              </p>

              {/* Technical highlight tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1 font-[family-name:var(--font-data)] text-[9px] text-zinc-400 uppercase tracking-wider">
                <span className="px-2 py-0.5 border border-zinc-800 bg-[#0c0d14] text-zinc-300">5 Full Pages</span>
                <span className="px-2 py-0.5 border border-zinc-800 bg-[#0c0d14] text-zinc-300">180K+ Views Verified</span>
                <span className="px-2 py-0.5 border border-zinc-800 bg-[#0c0d14] text-zinc-300">₨ 150K Budget Audit</span>
                <span className="px-2 py-0.5 border border-zinc-800 bg-[#0c0d14] text-zinc-300">A4 Print Ready</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto shrink-0">
              <a
                href="/docs/proposal.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-red-600 hover:bg-red-500 text-white font-[family-name:var(--font-heading)] font-black text-xs tracking-[0.2em] uppercase transition-colors text-center cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.4)]"
              >
                <span>Read Digital Proposal</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href="/docs/team-junoon-sponsorship-proposal.pdf"
                download="Team-Junoon-Official-Sponsorship-Proposal.pdf"
                className="flex items-center justify-center gap-2.5 px-5 py-4 bg-[#121318] hover:bg-[#181922] border border-zinc-700 hover:border-zinc-400 text-zinc-200 font-[family-name:var(--font-data)] text-xs tracking-wider uppercase transition-colors text-center cursor-pointer"
              >
                <span>Download PDF (541 KB)</span>
                <span className="text-red-500 font-bold">↓</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom bleed into Contact */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-10" style={{ background: "linear-gradient(to bottom, transparent, #000)" }} />
    </section>
  );
}
