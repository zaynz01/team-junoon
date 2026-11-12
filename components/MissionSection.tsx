"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

const StatCard = ({
  label, value, sub, delay, isInView, prefersReduced, highlight, amber,
}: {
  label: string; value: string; sub: string; delay: number;
  isInView: boolean; prefersReduced: boolean; highlight?: boolean; amber?: boolean;
}) => (
  <motion.div
    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    className="relative flex flex-col justify-between p-6 h-[170px] overflow-hidden carbon-fiber"
    style={{
      background: highlight ? "rgba(220,38,38,0.07)" : amber ? "rgba(180,83,9,0.05)" : "rgba(255,255,255,0.02)",
      border: highlight ? "1px solid rgba(220,38,38,0.2)" : amber ? "1px solid rgba(180,83,9,0.15)" : "1px solid rgba(255,255,255,0.04)",
    }}
  >
    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l" style={{ borderColor: highlight ? "#dc2626" : amber ? "#b45309" : "rgba(63,63,70,0.5)" }} />
    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r" style={{ borderColor: highlight ? "#dc2626" : amber ? "#b45309" : "rgba(63,63,70,0.5)" }} />

    <div className="flex justify-between items-center">
      <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.3em] uppercase" style={{ color: highlight ? "#f87171" : amber ? "#d97706" : "#52525b" }}>
        {label}
      </span>
      {(highlight || amber) && (
        <div className="w-1 h-1 rounded-full animate-pulse" style={{ background: highlight ? "#ef4444" : "#d97706" }} />
      )}
    </div>

    <div>
      <div className="font-[family-name:var(--font-display)] font-bold tracking-tighter" style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)", color: highlight ? "#fff" : amber ? "#fbbf24" : "#a1a1aa" }}>
        {value}
      </div>
      <div className="font-[family-name:var(--font-data)] text-[9px] uppercase tracking-widest mt-1" style={{ color: highlight ? "#fca5a5" : amber ? "#d97706" : "#3f3f46" }}>
        {sub}
      </div>
    </div>
  </motion.div>
);

export default function MissionSection() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      setMouse({ x: e.clientX - r.left, y: e.clientY - r.top });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="mission" ref={ref} className="relative overflow-hidden" style={{ background: "#07050a" }}>

      {/* Red dot grid — visible, not decorative noise */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(rgba(220,38,38,0.14) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />

      {/* Diagonal speed stripes */}
      <div className="speed-stripe z-0" />

      {/* Amber warmth bleeding up from hero — keeps color continuity */}
      <div className="absolute bottom-0 left-0 pointer-events-none z-0" style={{
        width: "70vw", height: "50vh",
        background: "radial-gradient(ellipse at 0% 100%, rgba(180,83,9,0.08) 0%, transparent 65%)",
      }} />

      {/* Mouse-tracking red spotlight */}
      {!prefersReduced && (
        <div className="absolute inset-0 pointer-events-none z-0" style={{
          background: `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, rgba(220,38,38,0.06), transparent 55%)`,
        }} />
      )}

      {/* Section index */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pt-24">
        <motion.div initial={prefersReduced ? false : { opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="flex items-center gap-4">
          <span className="font-[family-name:var(--font-data)] text-[10px] text-red-600 tracking-[0.4em]">01</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(220,38,38,0.25), transparent)" }} />
          <span className="font-[family-name:var(--font-heading)] text-[10px] text-zinc-600 tracking-[0.4em] uppercase">Mission Log</span>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 py-16 pb-32">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-8 items-start">

          {/* LEFT: Headline + Copy + Stats */}
            <div className="flex flex-col gap-8">
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-[family-name:var(--font-display)] font-black uppercase flex flex-col tracking-tighter leading-[0.85] select-none"
              style={{ fontSize: "clamp(3.4rem, 7.5vw, 7.5rem)" }}
            >
              <span className="text-white" style={{ textShadow: "0 0 80px rgba(220,38,38,0.25)" }}>OBSESSION,</span>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.5px rgba(220,38,38,0.5)" }}>ENGINEERED.</span>
            </motion.h2>

            {/* MANIFESTO CHAPTER 1: WHERE WE STARTED */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative pl-5 border-l-2 border-red-600/40"
            >
              <div className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.35em] uppercase text-red-500 mb-2 font-medium">
                01 // Where We Started · Highbrow College, Karachi
              </div>
              <p className="font-[family-name:var(--font-body)] text-sm md:text-base text-zinc-300 leading-relaxed font-light">
                Team Junoon didn&apos;t start because we wanted to pass a class or do a weekend science project. It started because six A-Level students at Highbrow College in Karachi wanted to see what happens when you treat a student competition like a real Formula 1 constructor.
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs md:text-sm text-zinc-400 leading-relaxed font-light mt-3">
                We looked at the Race Pakistan grid and realized something was missing: teams were either building fast cars with zero media presence, or they had great marketing but no engineering backbone. We decided to do both. We named the team Junoon (<span className="text-white font-medium">جنون</span>) because building a car from scratch in Karachi—between A-Level classes, late nights in CAD software, and hunting down local CNC workshops—requires absolute obsession.
              </p>
            </motion.div>

            {/* MANIFESTO CHAPTER 2: THE GRIND */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative pl-5 border-l-2 border-amber-600/40"
            >
              <div className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.35em] uppercase text-amber-500 mb-2 font-medium">
                02 // The Grind · Zero Off-The-Shelf
              </div>
              <p className="font-[family-name:var(--font-body)] text-xs md:text-sm text-zinc-300 leading-relaxed font-light">
                We don&apos;t buy off-the-shelf solutions. We design our aerodynamics in virtual wind tunnels. We machine our car bodies out of solid blocks. We 3D-print our own wings, source our own bearings, and shoot our own commercial-grade video content. We are out in the heat pitching to real companies, locking in sponsorships, and managing a Rs 150,000 budget to fund the entire operation ourselves.
              </p>
            </motion.div>

            {/* MANIFESTO CHAPTER 3: OUR MISSION (DUAL TARGETS) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-5 rounded-lg bg-zinc-950/70 border border-white/[0.06] flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-data)] text-[9px] tracking-[0.35em] uppercase text-zinc-400">
                  03 // Dual Targets · Race Pakistan &apos;27
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded bg-black/50 border border-red-600/20">
                  <div className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-red-400 font-semibold mb-1">
                    On The Track // Pure Velocity
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-xs text-zinc-300 leading-relaxed font-light">
                    Engineer a miniature CO&#x2082;-powered Formula 1 car designed to cover a 20-metre track in around one second.
                  </p>
                </div>

                <div className="p-3.5 rounded bg-black/50 border border-amber-600/20">
                  <div className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-amber-400 font-semibold mb-1">
                    Off The Track // Media Machine
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-xs text-zinc-300 leading-relaxed font-light">
                    Build a commercial brand commanding 17,000+ views in hours, delivering massive value to real-world corporate partners.
                  </p>
                </div>
              </div>

              <div className="pt-2 text-center sm:text-left border-t border-white/[0.05]">
                <p className="font-[family-name:var(--font-heading)] text-xs md:text-sm tracking-wide text-white uppercase font-bold">
                  We aren&apos;t just here to compete. <span className="text-red-500">We are here to set the benchmark.</span>
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <StatCard label="Track Velocity" value="~1.0s" sub="20-Metre Sprint" delay={0.45} isInView={isInView} prefersReduced={!!prefersReduced} highlight />
              <StatCard label="Precision" value="1:20" sub="CO₂ Scale Chassis" delay={0.55} isInView={isInView} prefersReduced={!!prefersReduced} />
              <StatCard label="Media Reach" value="17K+" sub="Views In Hours" delay={0.65} isInView={isInView} prefersReduced={!!prefersReduced} highlight />
              <StatCard label="Budget" value="₨ 150K" sub="Self-Funded & Backed" delay={0.75} isInView={isInView} prefersReduced={!!prefersReduced} amber />
            </div>
          </div>

          {/* RIGHT: hero-main.jpg re-treated in deep red — your team, different mood */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative xl:h-[680px] h-[440px] overflow-hidden"
          >
            {/* Frame corners */}
            <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-red-600 z-20 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 z-20 pointer-events-none" style={{ borderColor: "#b45309" }} />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-zinc-700 z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-zinc-700 z-20 pointer-events-none" />

            {/* The photo — deep red monochrome treatment: same team, cinematic mood */}
            <Image
              src="/hero-main.jpg"
              alt="Team Junoon — the crew and the machine"
              fill
              unoptimized
              className="object-cover object-center"
              style={{
                filter: "grayscale(100%) brightness(0.38) contrast(1.3) sepia(1) hue-rotate(310deg) saturate(4.5)",
              }}
            />

            {/* Left edge bleed into section bg */}
            <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #07050a 0%, transparent 25%, transparent 75%, #07050a 100%)" }} />
            {/* Bottom bleed */}
            <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: "linear-gradient(to top, #07050a 0%, transparent 40%)" }} />
            {/* Top bleed */}
            <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: "linear-gradient(to bottom, #07050a 0%, transparent 20%)" }} />

            {/* Caption — anchors the image as intentional, not accidental */}
            <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-red-600 animate-pulse" />
                <span className="font-[family-name:var(--font-data)] text-[8px] tracking-[0.4em] uppercase" style={{ color: "#b45309" }}>Team Junoon · 2027</span>
              </div>
              <span className="font-[family-name:var(--font-heading)] text-sm tracking-[0.15em] text-zinc-300 uppercase font-semibold">
                The Crew. The Machine. The Obsession.
              </span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom gradient — flows into Engineering blue-black */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-10" style={{ background: "linear-gradient(to bottom, transparent, #060d1a)" }} />
    </section>
  );
}
