"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Flag, Gauge, Users, Award, Handshake } from "lucide-react";

const desktopLinks = [
  { label: "Mission", href: "#mission" },
  { label: "Engineering", href: "#engineering" },
  { label: "Team", href: "#team" },
  { label: "Sponsors", href: "#sponsors" },
];

const mobileLinks = [
  { label: "Mission", href: "#mission", icon: Flag },
  { label: "Tech", href: "#engineering", icon: Gauge },
  { label: "Team", href: "#team", icon: Users },
  { label: "Sponsors", href: "#sponsors", icon: Award },
  { label: "Partner", href: "#contact", icon: Handshake },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const isClickScrollingRef = useRef(false);
  const clickScrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Do not allow scroll spy to hijack active state during a programmatic smooth scroll
      if (isClickScrollingRef.current) return;

      // Scroll Spy Logic
      const sections = ["#hero", "#mission", "#engineering", "#team", "#sponsors", "#contact"];
      let currentSection = "";
      
      for (const section of sections) {
        const el = document.querySelector(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
            currentSection = section;
          }
        }
      }
      
      const newHash = currentSection === "#hero" ? "" : currentSection;
      setActiveTab(newHash);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current);
    };
  }, []);

  const go = (href: string) => {
    const target = href === "#hero" ? "" : href;

    // Lock scroll spy during smooth scroll so intermediate sections don't cause jitter
    if (clickScrollTimeoutRef.current) {
      clearTimeout(clickScrollTimeoutRef.current);
    }
    isClickScrollingRef.current = true;
    setActiveTab(target);

    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

    // Release lock once smooth scrolling has concluded
    clickScrollTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);
  };

  return (
    <>
      {/* ─── MOBILE & TABLET TOP HEADER (Centered Logo) ─── */}
      <header
        className={`
          lg:hidden fixed top-0 left-0 right-0 z-40 transition-all duration-500
          ${scrolled
            ? "bg-black/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.6)] pointer-events-auto"
            : "bg-transparent pointer-events-none"
          }
        `}
      >
        <div className="w-full px-6 h-16 sm:h-18 md:h-20 flex items-center justify-center">
          <button
            onClick={() => go("#hero")}
            className="pointer-events-auto relative flex items-center justify-center active:opacity-60 transition-transform duration-200 active:scale-95"
            aria-label="Team Junoon - Back to top"
          >
            <Image
              src="/junoon-logo.png"
              alt="Team Junoon"
              width={220}
              height={66}
              className="h-10 sm:h-11 md:h-12 w-auto object-contain"
              priority
              unoptimized
            />
          </button>
        </div>
      </header>

      {/* ─── DESKTOP TOP NAV ─── */}
      <nav
        className={`
          hidden lg:block fixed top-0 left-0 right-0 z-40 transition-all duration-500
          ${scrolled
            ? "bg-black/75 backdrop-blur-2xl border-b border-white/[0.06]"
            : "bg-transparent"
          }
        `}
      >
        <div className="max-w-[1440px] mx-auto px-12 h-[80px] flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => go("#hero")} className="flex-shrink-0 active:opacity-60 transition-all duration-200 hover:opacity-90">
            <Image
              src="/junoon-logo.png"
              alt="Team Junoon"
              width={220}
              height={66}
              className="h-14 w-auto object-contain"
              priority
              unoptimized
            />
          </button>

          {/* Desktop links — perfectly centered */}
          <div className="flex items-center gap-10 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            {desktopLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative font-[family-name:var(--font-heading)] font-medium text-[11px] tracking-[0.35em] uppercase text-zinc-500 hover:text-white transition-colors duration-200 active:opacity-60 pb-px"
              >
                {l.label}
                {/* Underline grows from left on hover */}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-red-600 group-hover:w-full transition-all duration-300 ease-out" />
              </button>
            ))}
          </div>

          {/* Streamlined Top-Right Telemetry Capsule */}
          <div className="flex items-center">
            <div className="flex items-center bg-[#07070a]/90 backdrop-blur-md border border-white/[0.08] hover:border-zinc-600 rounded-full p-1 pl-3.5 pr-1.5 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
              {/* Official Proposal Link */}
              <a
                href="/docs/proposal.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-[family-name:var(--font-data)] text-[10px] tracking-widest uppercase text-zinc-300 hover:text-white transition-colors py-1 pr-3 border-r border-white/[0.08] group"
                aria-label="Official Sponsorship Proposal"
                title="Review Official Sponsorship Proposal"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                <span className="font-bold">Proposal</span>
                <ArrowUpRight size={11} className="text-zinc-500 group-hover:text-red-500 transition-colors" />
              </a>

              {/* Instagram Icon Trigger */}
              <a
                href="https://instagram.com/teamjunoon.hb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all duration-200 ml-1 group"
                aria-label="Instagram @teamjunoon.hb"
                title="@teamjunoon.hb on Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:text-red-500 transition-colors"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── MOBILE BOTTOM NAV (Fluid Mechanical Pill Dock) ─── */}
      <nav className="lg:hidden fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
        <div className="w-max mx-auto bg-[#08090f]/90 backdrop-blur-[24px] saturate-[180%] border-t border-white/[0.22] border-l border-white/[0.1] border-r border-white/[0.08] border-b border-white/[0.04] rounded-full p-1.5 flex items-center gap-1 shadow-[0_12px_40px_rgba(0,0,0,0.8),inset_0_1px_1px_0_rgba(255,255,255,0.15)] pointer-events-auto">
          {mobileLinks.map((l) => {
            const Icon = l.icon;
            const isActive = activeTab === l.href;
            return (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={`relative flex items-center justify-center h-11 rounded-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer select-none ${
                  isActive
                    ? "bg-red-600 text-white px-4.5 shadow-[0_0_20px_rgba(220,38,38,0.45)]"
                    : "bg-transparent hover:bg-white/5 w-11 px-0 text-zinc-400 hover:text-zinc-200"
                }`}
                aria-label={l.label}
              >
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.5 : 2}
                  className="shrink-0 transition-colors duration-200"
                />
                
                <div 
                  className={`grid transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? "grid-cols-[1fr] opacity-100"
                      : "grid-cols-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden flex items-center">
                    <span className="font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 pr-0.5">
                      {l.label}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
