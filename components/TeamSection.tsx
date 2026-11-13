"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useAnimation } from "framer-motion";

const members = [
  {
    number: "01",
    name: "Zain Khan",
    role: "Team Lead",
    accent: "Head Boy · Team Principal",
    quote:
      "My job is to build the engine outside the car. I handle the team’s overall direction, web development, and corporate sponsorships. As Head Boy at Highbrow College, I make sure we aren’t just completing a school project, but building a legitimate motorsport brand that people actually care about and sponsors want to back with real money.",
    photo: "/team/zain.jpg",
    amberAccent: false,
  },
  {
    number: "02",
    name: "Arib",
    role: "Technical Lead",
    accent: "Aerodynamics & CFD",
    quote:
      "I live in 3D CAD software. My role is to design the car's aerodynamics and run virtual wind tunnel simulations. Every curve on our car exists for a reason. I analyze drag and airflow to shave off every possible millisecond before we ever send a file to the machines.",
    photo: "/team/arib.jpg",
    amberAccent: true,
  },
  {
    number: "03",
    name: "Saad",
    role: "Manufacturing Lead",
    accent: "CNC & Assembly",
    quote:
      "I turn Arib’s screen designs into physical reality. I handle the dirty work—multi-axis CNC machining, 3D printing our aero wings in ABS/PLA, installing high-speed bearings, and the final mechanical assembly. My goal is to ensure the car survives the launch pressure and stays in one piece at the finish line.",
    photo: "/team/saad.jpg",
    amberAccent: false,
  },
  {
    number: "04",
    name: "Haad",
    role: "Design Lead",
    accent: "Visual Identity & Livery",
    quote:
      "I control how Team Junoon looks. From the Urdu calligraphy forming our F1 logo to the exact sponsor placements on our black racing jackets and car livery, I make sure our visual identity stays aggressive, clean, and impossible to ignore on the track.",
    photo: "/team/haad.jpg",
    amberAccent: true,
  },
  {
    number: "05",
    name: "Faizan",
    role: "Media Lead",
    accent: "Cinematography & PR",
    quote:
      "I shoot and edit everything you see. Engineering is boring if nobody sees the work behind it. My job is to take raw CNC machining and track testing and turn it into high-end cinematic Reels, photography, and commercials that pull in thousands of views.",
    photo: "/team/faizan.jpg",
    amberAccent: false,
  },
  {
    number: "06",
    name: "Rayyan",
    role: "Finance Lead",
    accent: "Commercials & Budget",
    quote:
      "I own the campaign budget and report on it. Sponsorship money isn’t free—it’s an investment. My job is to track every single rupee we spend on manufacturing, media, and logistics to ensure we never bleed cash, we stay under budget, and our partners actually get the ROI we promised them.",
    photo: "/team/rayyan.jpg",
    amberAccent: true,
  },
];

function DriverCard({ member, index, isInView, reduced }: { member: typeof members[0]; index: number; isInView: boolean; reduced: boolean }) {
  const sweep = useAnimation();
  const [hot, setHot] = useState(false);
  const isAmber = member.amberAccent;

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setHot(true);
    }
  }, []);

  const onEnter = async () => {
    if (reduced) return;
    setHot(true);
    sweep.set({ x: "-110%" });
    await sweep.start({ x: "110%", transition: { duration: 0.5, ease: [0.4, 0, 0.6, 1] } });
  };

  const onLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    setHot(false);
  };

  const accentColor = isAmber ? "#b45309" : "#dc2626";
  const accentColorDim = isAmber ? "rgba(180,83,9,0.15)" : "rgba(220,38,38,0.15)";
  const bgHot = isAmber ? "#0d0a06" : "#0f0906";
  const bgCold = isAmber ? "#08060a" : "#07050a";

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.08 + index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group relative overflow-hidden cursor-default select-none flex flex-col justify-end"
      style={{ minHeight: "540px", background: hot ? bgHot : bgCold }}
    >
      {/* Member portrait photo */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={member.photo}
          alt={`${member.name} - ${member.role}`}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 33vw"
          priority
          unoptimized
          className="object-cover object-top filter grayscale contrast-[1.2] brightness-95 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-105 group-hover:contrast-125 opacity-85 md:opacity-75 group-hover:opacity-100"
        />
      </div>

      {/* Left border — accent color */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-300 z-20" style={{ background: hot ? accentColor : `${accentColor}33` }} />

      {/* Deep gradient masking for text & quote legibility: top 40% crystal clear for crisp face visibility */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to top, rgba(7,5,10,0.98) 0%, rgba(7,5,10,0.95) 35%, rgba(7,5,10,0.5) 48%, rgba(7,5,10,0) 62%)`,
        }}
      />

      {/* Top shadow gradient for accent tag clarity */}
      <div
        className="absolute top-0 left-0 right-0 h-24 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(5,5,7,0.85) 0%, transparent 100%)",
        }}
      />

      {/* Bottom radial glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10"
        style={{
          background: `radial-gradient(ellipse at 0% 110%, ${accentColorDim} 0%, transparent 60%)`,
          opacity: hot ? 1 : 0.3,
        }}
      />

      {/* Massive race number — textural bleed */}
      <div className="absolute inset-0 flex items-center justify-end overflow-hidden pointer-events-none z-10" aria-hidden>
        <span
          className="font-[family-name:var(--font-display)] font-bold leading-none transition-colors duration-500 select-none"
          style={{
            fontSize: "clamp(8rem,18vw,16rem)",
            letterSpacing: "-0.06em",
            color: hot ? `${accentColor}25` : `${accentColor}0e`,
            marginRight: "-0.05em",
            lineHeight: 0.85,
          }}
        >
          {member.number}
        </span>
      </div>

      {/* Radar sweep */}
      <motion.div
        animate={sweep}
        className="absolute inset-y-0 w-[1.5px] pointer-events-none z-30"
        style={{
          background: `linear-gradient(to bottom, transparent 0%, ${accentColor}dd 40%, ${accentColor}ff 50%, ${accentColor}dd 60%, transparent 100%)`,
          x: "-110%",
        }}
      />

      {/* Bottom scale-in accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left z-20 pointer-events-none"
        style={{ background: accentColor }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hot ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Accent tag — top right */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: hot ? accentColor : "rgba(113,113,122,0.5)" }} />
        <span className="font-[family-name:var(--font-data)] text-[8.5px] tracking-[0.35em] uppercase font-medium" style={{ color: hot ? accentColor : "rgba(161,161,170,0.85)" }}>
          {member.accent}
        </span>
      </div>

      {/* Name + Role + Quote strip (FIA Constructor Paddock Credential Pass) */}
      <div className="relative z-20 m-3 p-5 liquid-glass flex flex-col justify-end">
        <div className="flex items-center justify-between mb-1.5">
          <div className="font-[family-name:var(--font-heading)] font-semibold text-[10px] tracking-[0.35em] uppercase transition-colors duration-300" style={{ color: hot ? accentColor : `${accentColor}cc` }}>
            {member.role}
          </div>
          <span className="font-[family-name:var(--font-data)] text-[8px] text-zinc-500 uppercase tracking-widest">
            HB-F1 // PADDOCK
          </span>
        </div>
        <h3 className="font-[family-name:var(--font-display)] font-bold text-white uppercase text-2xl md:text-3xl tracking-tight leading-none mb-3">
          {member.name}
        </h3>
        <div className="pt-2.5 border-t border-white/[0.08] relative">
          <p className="font-[family-name:var(--font-body)] text-[11px] sm:text-xs leading-relaxed text-zinc-300 font-light italic">
            &ldquo;{member.quote}&rdquo;
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function TeamSection() {
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hasScrolled, setHasScrolled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll affordance on mobile
  useEffect(() => {
    if (isInView && scrollRef.current && !hasScrolled) {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        const timer = setTimeout(() => {
          if (!hasScrolled && scrollRef.current) {
            // Scroll to the second card (width of one card ~ 85vw)
            const scrollAmount = window.innerWidth * 0.85;
            scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
          }
        }, 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [isInView, hasScrolled]);

  return (
    <section id="team" className="relative overflow-hidden" style={{ background: "#0a0805" }}>

      {/* Diagonal speed stripe — amber version for warmth */}
      <div className="speed-stripe-amber z-0" />

      {/* Studio light glow — top-right, like an overhead hangar light */}
      <div className="absolute top-0 right-0 pointer-events-none z-0" style={{
        width: "60vw", height: "60vh",
        background: "radial-gradient(ellipse at 100% 0%, rgba(180,83,9,0.07) 0%, transparent 60%)",
      }} />

      {/* Massive team number watermark — behind everything */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden" aria-hidden>
        <span
          className="font-[family-name:var(--font-display)] font-black select-none"
          style={{
            fontSize: "clamp(28rem,50vw,60rem)",
            letterSpacing: "-0.08em",
            lineHeight: 0.8,
            color: "rgba(255,255,255,0.014)",
          }}
        >
          27
        </span>
      </div>

      {/* Section label */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 pt-24 pb-10"
        >
          <span className="font-[family-name:var(--font-data)] text-[10px] text-red-600 tracking-[0.4em]">03</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, rgba(180,83,9,0.2), transparent)" }} />
          <span className="font-[family-name:var(--font-heading)] text-[10px] text-zinc-600 tracking-[0.4em] uppercase">The Core</span>
        </motion.div>
      </div>

      {/* Editorial headline */}
      <div ref={ref} className="relative z-10 overflow-hidden px-6 md:px-12">
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="font-[family-name:var(--font-display)] font-bold text-white uppercase"
          style={{ fontSize: "clamp(4.2rem,15vw,15rem)", letterSpacing: "-0.045em", lineHeight: 0.87 }}
        >
          The<br />
          <span style={{ color: "rgba(255,255,255,0.09)" }}>Crew.</span>
        </motion.h2>
      </div>

      {/* Driver grid / Carousel */}
      <div 
        ref={scrollRef}
        onScroll={() => setHasScrolled(true)}
        onTouchStart={() => setHasScrolled(true)}
        className="relative z-10 flex md:grid md:grid-cols-2 lg:grid-cols-3 mt-8 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:snap-none hide-scrollbar px-6 md:px-12 max-w-[1440px] mx-auto gap-4 md:gap-4"
      >
        {members.map((m, i) => (
          <div key={m.number} className="w-[82vw] max-w-[340px] md:max-w-none md:w-full flex-shrink-0 md:flex-shrink snap-center md:snap-align-none">
            <DriverCard member={m} index={i} isInView={isInView} reduced={reduced} />
          </div>
        ))}
      </div>

      {/* Footer caption */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="font-[family-name:var(--font-data)] text-[9px] text-zinc-700 tracking-[0.4em] uppercase mt-6 pb-20"
        >
          Team Junoon · Race Pakistan &apos;27 · @teamjunoon.hb
        </motion.p>
      </div>

      {/* Gradient bleed into Sponsors */}
      <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-10" style={{ background: "linear-gradient(to bottom, transparent, #050507)" }} />
    </section>
  );
}
