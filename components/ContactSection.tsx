"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Minimalist CAD Wireframe visualizing Sponsor Zones
const ChassisWireframe = ({ selectedZone, onSelectZone }: { selectedZone: string; onSelectZone: (zone: string) => void }) => (
  <svg viewBox="0 0 400 800" className="w-full h-auto max-w-[280px] mx-auto overflow-visible">
    <defs>
      <linearGradient id="laserFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
      </linearGradient>
    </defs>
    
    {/* Grid / Scale lines behind */}
    <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
      {[...Array(17)].map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />
      ))}
      {[...Array(9)].map((_, i) => (
        <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="800" />
      ))}
    </g>

    {/* Structural Wireframe */}
    <g className="text-zinc-700" fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Front Wing */}
      <path d="M 120 100 L 280 100 L 290 140 L 110 140 Z" />
      {/* Nose Cone */}
      <path d="M 185 140 L 215 140 L 230 300 L 170 300 Z" />
      {/* Front Suspension */}
      <line x1="180" y1="220" x2="100" y2="240" />
      <line x1="180" y1="260" x2="100" y2="250" />
      <line x1="220" y1="220" x2="300" y2="240" />
      <line x1="220" y1="260" x2="300" y2="250" />
      {/* Front Wheels */}
      <rect x="70" y="190" width="30" height="90" rx="2" />
      <rect x="300" y="190" width="30" height="90" rx="2" />
      {/* Halo / Cockpit */}
      <path d="M 170 300 C 170 280, 230 280, 230 300 L 230 450 C 230 480, 170 480, 170 450 Z" />
      {/* Sidepods */}
      <path d="M 140 330 C 110 330, 120 480, 150 500 L 170 500 L 170 330 Z" />
      <path d="M 260 330 C 290 330, 280 480, 250 500 L 230 500 L 230 330 Z" />
      {/* Engine Cover */}
      <path d="M 180 450 L 220 450 L 210 600 L 190 600 Z" />
      {/* Rear Suspension */}
      <line x1="190" y1="560" x2="110" y2="580" />
      <line x1="190" y1="590" x2="110" y2="590" />
      <line x1="210" y1="560" x2="290" y2="580" />
      <line x1="210" y1="590" x2="290" y2="590" />
      {/* Rear Wheels */}
      <rect x="70" y="530" width="40" height="100" rx="2" />
      <rect x="290" y="530" width="40" height="100" rx="2" />
      {/* Rear Wing */}
      <path d="M 130 630 L 270 630 L 280 680 L 120 680 Z" />
    </g>

    {/* SPONSOR ZONES - RAW PIT WALL OVERLAY */}
    <g className="cursor-pointer">
      {/* Nose (Zone A) */}
      <g onClick={() => onSelectZone("Zone A (Nose Cone)")}>
        <rect
          x="187"
          y="150"
          width="26"
          height="80"
          fill={selectedZone.includes("Zone A") || selectedZone.includes("Title Partner") ? "rgba(220,38,38,0.3)" : "rgba(220,38,38,0.08)"}
          stroke="#dc2626"
          strokeWidth={selectedZone.includes("Zone A") ? "2" : "1"}
          strokeDasharray={selectedZone.includes("Zone A") ? "none" : "2 2"}
          className="transition-all duration-200"
        />
        <text x="200" y="195" fill={selectedZone.includes("Zone A") ? "#ffffff" : "#dc2626"} fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">A</text>
      </g>
      
      {/* Sidepods (Zone B) */}
      <g onClick={() => onSelectZone("Zone B (Sidepods)")}>
        <rect
          x="145"
          y="350"
          width="20"
          height="120"
          fill={selectedZone.includes("Zone B") || selectedZone.includes("Title Partner") ? "rgba(220,38,38,0.3)" : "rgba(220,38,38,0.08)"}
          stroke="#dc2626"
          strokeWidth={selectedZone.includes("Zone B") ? "2" : "1"}
          strokeDasharray={selectedZone.includes("Zone B") ? "none" : "2 2"}
          className="transition-all duration-200"
        />
        <text x="155" y="415" fill={selectedZone.includes("Zone B") ? "#ffffff" : "#dc2626"} fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">B</text>
        
        <rect
          x="235"
          y="350"
          width="20"
          height="120"
          fill={selectedZone.includes("Zone B") || selectedZone.includes("Title Partner") ? "rgba(220,38,38,0.3)" : "rgba(220,38,38,0.08)"}
          stroke="#dc2626"
          strokeWidth={selectedZone.includes("Zone B") ? "2" : "1"}
          strokeDasharray={selectedZone.includes("Zone B") ? "none" : "2 2"}
          className="transition-all duration-200"
        />
        <text x="245" y="415" fill={selectedZone.includes("Zone B") ? "#ffffff" : "#dc2626"} fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">B</text>
      </g>

      {/* Rear Wing (Zone C) */}
      <g onClick={() => onSelectZone("Zone C (Rear Wing)")}>
        <rect
          x="140"
          y="640"
          width="120"
          height="30"
          fill={selectedZone.includes("Zone C") || selectedZone.includes("Title Partner") ? "rgba(220,38,38,0.3)" : "rgba(220,38,38,0.08)"}
          stroke="#dc2626"
          strokeWidth={selectedZone.includes("Zone C") ? "2" : "1"}
          strokeDasharray={selectedZone.includes("Zone C") ? "none" : "2 2"}
          className="transition-all duration-200"
        />
        <text x="200" y="660" fill={selectedZone.includes("Zone C") ? "#ffffff" : "#dc2626"} fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">C</text>
      </g>
    </g>
    
    {/* Scanning Laser Line Effect */}
    <line x1="0" y1="0" x2="400" y2="0" stroke="url(#laserFade)" strokeWidth="4" opacity="0.4">
      <animate attributeName="y1" values="-100;900;-100" dur="6s" repeatCount="indefinite" />
      <animate attributeName="y2" values="-100;900;-100" dur="6s" repeatCount="indefinite" />
    </line>
  </svg>
);

// Pure Pit-Wall Brutalist Input Bay
interface BrutalistInputProps {
  id: string;
  name?: string;
  label: string;
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
}

const BrutalistInput = ({ id, name, label, placeholder, type = "text", value, onChange, required = true }: BrutalistInputProps) => (
  <div className="flex flex-col gap-1.5 group">
    {/* Clean Brutalist Label Header */}
    <div className="flex items-center px-0.5">
      <label htmlFor={id} className="font-[family-name:var(--font-heading)] text-[11px] tracking-[0.2em] uppercase font-bold text-zinc-300 group-focus-within:text-white transition-colors">
        {label}
      </label>
    </div>

    {/* High-Contrast CNC Milled Input Bay with Red Notch & Terminal Prompt */}
    <div className="relative flex items-start border border-white/[0.08] bg-[#050609] group-hover:border-zinc-500 focus-within:border-red-500/80 focus-within:shadow-[0_0_20px_rgba(220,38,38,0.25),inset_0_2px_4px_rgba(0,0,0,0.9)] shadow-[inset_0_2px_5px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.05)] transition-all duration-150 border-l-4 border-l-red-600">
      {/* Corner crosshairs */}
      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-zinc-600 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-zinc-600 pointer-events-none" />

      {/* Terminal prompt prefix */}
      <span className="font-[family-name:var(--font-data)] text-red-500 font-black text-sm pl-3.5 pr-1.5 pt-3 select-none pointer-events-none">
        &gt;
      </span>

      {type === "textarea" ? (
        <textarea
          id={id}
          name={name || id}
          rows={3}
          required={required}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-white px-2 py-3 font-[family-name:var(--font-data)] text-xs md:text-sm leading-relaxed outline-none transition-all resize-none placeholder:text-zinc-500 placeholder:font-light"
          placeholder={placeholder}
        />
      ) : (
        <input
          id={id}
          name={name || id}
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-white px-2 py-3 font-[family-name:var(--font-data)] text-xs md:text-sm leading-relaxed outline-none transition-all placeholder:text-zinc-500 placeholder:font-light"
          placeholder={placeholder}
        />
      )}
    </div>
  </div>
);

export default function ContactSection() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [selectedZone, setSelectedZone] = useState<string>("Zone B (Sidepods)");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const name    = (data.get("name")    as string) || "";
    const company = (data.get("company") as string) || "";
    const email   = (data.get("email")   as string) || "";
    const message = (data.get("message") as string) || "";

    const text = [
      "🏁 *SPONSORSHIP PROPOSAL — TEAM JUNOON*",
      "Race Pakistan '27 · Formula 1 in Schools",
      "",
      `*Placement:* ${selectedZone}`,
      `*Contact:* ${name}`,
      `*Company / Brand:* ${company}`,
      `*Email:* ${email}`,
      "",
      "*Proposal Parameters:*",
      message || "Ready to discuss deliverables, branding exposure, and budget tiers.",
      "",
      "——",
      "Transmitted via Pit Wall Terminal (teamjunoon.com)",
    ].join("\n");

    window.open(
      `https://wa.me/923180028649?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-black">
      {/* Subtle pit wall lighting */}
      {!prefersReduced && (
        <div className="absolute right-0 top-1/4 w-[600px] h-[600px] pointer-events-none z-0" style={{ background: "radial-gradient(ellipse at 100% 50%, rgba(220,38,38,0.06) 0%, transparent 60%)" }} />
      )}

      {/* Grid floor */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div ref={ref} className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pt-28 pb-16">
        {/* Section label */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-5 mb-14"
        >
          <span className="font-[family-name:var(--font-data)] text-[10px] text-red-600 tracking-[0.4em]">04</span>
          <div className="flex-1 h-px bg-zinc-800" />
          <span className="font-[family-name:var(--font-heading)] text-[10px] text-zinc-500 tracking-[0.4em] uppercase">Partnership Terminal</span>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-16 items-start">

          {/* LEFT: The Blueprint Pitch */}
          <div className="xl:col-span-5 flex flex-col gap-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-2"
            >
              <h2
                className="font-[family-name:var(--font-display)] font-black uppercase flex flex-col tracking-tighter leading-[0.88] select-none"
                style={{ fontSize: "clamp(3.2rem, 5.5vw, 6rem)" }}
              >
                <span className="text-white">SECURE YOUR</span>
                <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.25)" }}>SPOT ON THE GRID.</span>
              </h2>
              <p className="font-[family-name:var(--font-body)] text-sm md:text-base text-zinc-400 font-light leading-relaxed mt-2">
                Your brand on Pakistan&apos;s fastest student-built machine. Position your corporate identity directly on our aerodynamic chassis and cinematic media engine.
              </p>
            </motion.div>

            {/* Brutalist Blueprint Box */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-6 items-center bg-[#070709] border border-zinc-800 p-6 relative overflow-hidden"
            >
              {/* Corner tick marks */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-zinc-500" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-zinc-500" />
              
              {/* SVG Blueprint */}
              <div className="w-full sm:w-1/2 shrink-0">
                <ChassisWireframe selectedZone={selectedZone} onSelectZone={setSelectedZone} />
              </div>
              
              {/* Legend with interactive clicking */}
              <div className="w-full sm:w-1/2 flex flex-col gap-3">
                <div
                  onClick={() => setSelectedZone("Zone A (Nose Cone)")}
                  className={`flex flex-col gap-1 p-2.5 border cursor-pointer transition-all ${
                    selectedZone.includes("Zone A")
                      ? "border-red-600 bg-red-950/20"
                      : "border-zinc-800 bg-black hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-heading)] text-xs tracking-wider text-white uppercase font-bold">Zone A · Nose Cone</span>
                    <span className="font-[family-name:var(--font-data)] text-[9px] text-red-500 font-bold uppercase">Frontal</span>
                  </div>
                  <span className="font-[family-name:var(--font-body)] text-[11px] text-zinc-400 font-light leading-snug">Maximum frontal broadcast visibility during head-on tracking shots.</span>
                </div>

                <div
                  onClick={() => setSelectedZone("Zone B (Sidepods)")}
                  className={`flex flex-col gap-1 p-2.5 border cursor-pointer transition-all ${
                    selectedZone.includes("Zone B")
                      ? "border-red-600 bg-red-950/20"
                      : "border-zinc-800 bg-black hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-heading)] text-xs tracking-wider text-white uppercase font-bold">Zone B · Sidepods</span>
                    <span className="font-[family-name:var(--font-data)] text-[9px] text-red-500 font-bold uppercase">Lateral</span>
                  </div>
                  <span className="font-[family-name:var(--font-body)] text-[11px] text-zinc-400 font-light leading-snug">Primary lateral exposure. High engagement during pit-lane coverage.</span>
                </div>

                <div
                  onClick={() => setSelectedZone("Zone C (Rear Wing)")}
                  className={`flex flex-col gap-1 p-2.5 border cursor-pointer transition-all ${
                    selectedZone.includes("Zone C")
                      ? "border-red-600 bg-red-950/20"
                      : "border-zinc-800 bg-black hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-heading)] text-xs tracking-wider text-white uppercase font-bold">Zone C · Rear Wing</span>
                    <span className="font-[family-name:var(--font-data)] text-[9px] text-red-500 font-bold uppercase">Aero</span>
                  </div>
                  <span className="font-[family-name:var(--font-body)] text-[11px] text-zinc-400 font-light leading-snug">Small-format mark. Wing chord is limited to 15–30 mm by the rulebook.</span>
                </div>
              </div>
            </motion.div>

            {/* Direct link to official proposal */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 bg-[#08080a] border border-zinc-800 text-[11px] font-[family-name:var(--font-data)]">
              <span className="text-zinc-400">Evaluating terms before transmitting?</span>
              <div className="flex items-center gap-3">
                <a
                  href="/docs/proposal.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-400 font-bold uppercase tracking-wider flex items-center gap-1"
                >
                  <span>Read 5-Page Proposal</span>
                  <ArrowUpRight size={12} />
                </a>
                <span className="text-zinc-600">·</span>
                <a
                  href="/docs/team-junoon-sponsorship-proposal.pdf"
                  download="Team-Junoon-Official-Sponsorship-Proposal.pdf"
                  className="text-zinc-400 hover:text-white uppercase tracking-wider flex items-center gap-1"
                >
                  <span>PDF (541 KB)</span>
                  <span className="text-red-500 font-bold">↓</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: THE BRUTALIST PIT WALL TERMINAL */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="xl:col-span-7 w-full max-w-2xl mx-auto xl:mr-0"
          >
            {sent ? (
              <div className="flex flex-col gap-4 py-16 px-8 bg-[#09090b] border-2 border-red-600 text-center items-center">
                <div className="font-[family-name:var(--font-data)] text-xs text-red-500 tracking-[0.3em] uppercase">
                  TRANSMISSION CONFIRMED
                </div>
                <h3
                  className="font-[family-name:var(--font-display)] font-bold text-white uppercase text-4xl"
                  style={{ letterSpacing: "-0.03em", lineHeight: 0.95 }}
                >
                  Proposal Dispatched.
                </h3>
                <p className="font-[family-name:var(--font-body)] text-zinc-400 text-sm leading-relaxed font-light max-w-md">
                  Your parameters have been packaged and dispatched directly to Zain Khan &amp; Rayyan via WhatsApp. We will reply within 2 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 px-6 py-3 bg-zinc-900 border border-zinc-700 hover:border-white text-white font-[family-name:var(--font-data)] text-[11px] tracking-widest uppercase transition-colors cursor-pointer"
                >
                  [ Send Another Proposal ]
                </button>
              </div>
            ) : (
              <div className="relative liquid-glass p-6 sm:p-9">
                {/* Red Corner Notches */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-600" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-600" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-zinc-700" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-zinc-700" />

                {/* Minimalist Telemetry Bar */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    <span className="font-[family-name:var(--font-data)] text-[10px] text-zinc-300 font-bold tracking-[0.3em] uppercase">
                      Telemetry Intake // 2027 Campaign
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-data)] text-[9px] text-zinc-500 uppercase tracking-widest hidden sm:inline">
                    HB-F1 // Karachi
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* BRUTALIST INPUT BAYS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <BrutalistInput
                      id="name"
                      label="Primary Contact"
                      placeholder="ENTER FULL NAME"
                      required
                    />

                    <BrutalistInput
                      id="company"
                      label="Organization / Brand"
                      placeholder="ENTER COMPANY OR BRAND"
                      required
                    />
                  </div>

                  <BrutalistInput
                    id="email"
                    type="email"
                    label="Corporate Email"
                    placeholder="ENTER OFFICIAL CORPORATE EMAIL"
                    required
                  />

                  <BrutalistInput
                    id="message"
                    type="textarea"
                    label="Proposal Parameters"
                    placeholder="SPECIFY TARGET DELIVERABLES, BUDGET TIER, OR CAMPAIGN OBJECTIVES..."
                    required
                  />

                  {/* PURE BRUTALIST LAUNCH TRIGGER */}
                  <div className="flex flex-col gap-2.5 mt-2">
                    <button
                      type="submit"
                      className="group relative flex items-center justify-between w-full h-[54px] px-6 bg-red-600 hover:bg-red-500 text-white font-[family-name:var(--font-heading)] font-black text-sm tracking-[0.25em] uppercase transition-colors duration-150 cursor-pointer"
                    >
                      <span>INITIALIZE PROPOSAL</span>
                      <div className="flex items-center gap-2 font-[family-name:var(--font-data)] text-xs font-semibold tracking-wider text-red-200 group-hover:text-white transition-colors">
                        <span>[ DISPATCH ↗ ]</span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between text-[9px] font-[family-name:var(--font-data)] text-zinc-500 tracking-wider">
                      <span>SECURE WHATSAPP ROUTING</span>
                      <span>DIRECT TO TEAM PRINCIPAL</span>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>

        {/* Footer strip */}
        <div className="mt-24 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <span className="font-[family-name:var(--font-data)] text-[9px] text-zinc-600 tracking-[0.4em] uppercase">
            © 2026 Team Junoon · Highbrow College, Karachi
          </span>
          <span className="font-[family-name:var(--font-data)] text-[9px] text-zinc-600 tracking-[0.4em] uppercase">
            Race Pakistan &apos;27 Competitor
          </span>
        </div>
      </div>
    </section>
  );
}
