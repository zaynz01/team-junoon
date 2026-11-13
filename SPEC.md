# Team Junoon Website: Engineering & Content Specification (v1.1)

## A. Operating Rules & Core Constraints

1. **Truth-First Engineering**: Every number, date, claim, name, and deliverable shown on the site comes from `content/facts.ts` or `content/tiers.ts`. No fabricated or simulated metrics (no unverified Cd/Cl or tolerance numbers).
2. **Harmonized 3-Tier Commercial Structure**: The official commercial proposal defines 3 tiers:
   - **Title Partner** (₨ 60,000 · 1 Slot · 100% Category Exclusivity)
   - **Gold Partner** (₨ 40,000 · 2 Slots · 100% Category Exclusivity)
   - **Silver Partner** (₨ 20,000 · 3 Slots · Non-exclusive)
3. **Hybrid Architecture**:
   - Single-page high-converting core narrative on `/` (`Mission → Engineering → Team → Sponsorship Tiers + Paddock Dossier → Telemetry Dispatch`).
   - High-ROI utility extensions: `/docs/proposal.html` & PDF, `/partner/configurator` (interactive 2D livery canvas).
4. **Enforced Claims Policy**: `scripts/check-claims.mjs` runs during `prebuild` to fail builds containing disallowed marketing fluff (`self-funded`, `Cd: 0.24`, `guaranteed`, `VIP`, `SYS.ONLINE`).
5. **Color & Accessibility (WCAG 2.1 AA)**:
   - Background: Pure black `#000000`, Carbon `#0a0a0a`.
   - Crimson `#dc2626` only for text ≥ 24px, borders, icons, and UI accents.
   - Small text uses `#ef4444` (5.6:1 contrast ratio against black).
6. **Communication Channels**:
   - Primary: Instant WhatsApp Telemetry Dispatch (`wa.me/923180028649`) with structured payload.
   - Secondary: Direct email / corporate inquiry relay.

---

## B. Source of Truth: Data Layer

### `content/facts.ts`
- Team identity: Team Junoon, Highbrow College, Race Pakistan '27, 6 members.
- Contact endpoints: WhatsApp E.164 `923180028649`, email `teamjunoonhb@gmail.com`, IG `@teamjunoon.hb`.
- Funding line: "Backed by Highbrow College. Raising the rest from partners." Campaign target: ₨ 150,000.
- Audience reach: 180,000+ organic views across content network.
- Engineering parameters: Target sprint time ~1.0 s over 20-metre track.

### `content/tiers.ts`
- Direct extraction from Page 4 of the official sponsorship proposal (`public/docs/proposal.html`).

---

## C. Automated Claims Guard (`scripts/check-claims.mjs`)
Scans `app/`, `components/`, and `content/` to prevent regressions:
- Banned regex: `/self-?funded/i`, `/fund the entire/i`, `/fund(ing)? (it )?ourselves/i`, `/guaranteed/i`, `/\bVIP\b/i`, `/every gram/i`, `/the physics are exact/i`, `/Cd:\s*0\.24/`, `/Cl:\s*[−-]?1\.8/`, `/FLOW:\s*LAMINAR/i`, `/SYS\.ONLINE/i`, `/±\s*0\.1\s*mm/i`.
