# Project memory

## Product intent & audience

- Developer portfolio for Gantharuban S; user wants a premium, cinematic developer portfolio (not a conventional template look), targeting technical + creative audiences.
- User works iteratively: requires full audit + approval before any file modifications; explicitly forbids deleting/simplifying existing content or rebuilding from scratch.

## Brand personality & voice

- Cinematic, high-craft, premium storytelling; "composed lighting" over generic glow effects; film-style metaphors (curtains, shutters, horizon lines) are on-brand.

## Visual design & UX direction

- Dark obsidian palette: `#100e0d` background, gold `#c69b51` (engineer identity), crimson `#8d2929` (creator identity). Fonts: Cormorant Garamond, DM Sans, Manrope.
- Existing visual language: multi-layer curtain page transitions, dual-hemisphere split screen, letter-by-letter name reveals, 3-column horizon bar, schematic SVGs in case studies.
- Known anti-patterns to replace: giant `filter: blur(120px)` glow blobs (`.gold-glow`/`.red-glow`, App.css ~75–94), crimson rim radial-blur backdrop, `drop-shadow` on large portrait PNG, weak top overlay gradient (0.16 opacity) letting bright portrait PNG glow through. Portrait asset `hero-character.png` likely has baked-in bright background — needs re-export/WebP.
- Upgrade direction (proposed, not yet approved): Three.js depth-parallax hero, GSAP pinned ScrollTrigger storytelling (scrubbed RISC-V pipeline, rover assembly, horizontal case-study gallery, split-text headlines), shutter-style route reveals with per-route accent colors, 8px spacing rhythm.
- Accessibility: `prefers-reduced-motion` respected throughout; keyboard polish needed on hover-driven split screen.

## Decisions, constraints & rationale

- Stack: React 19.3 + Vite 8, plain JS/JSX, no TypeScript, no react-router — custom context router in `src/router/` (pathname + hash, back/forward sync). Routes: `/` Welcome → `/explore` → `/technical`, `/creative`, `/complete`, `/project/:id`.
- GSAP 3.15 + ScrollTrigger, Lenis 1.3 smooth scroll (wired into GSAP ticker). Three.js 0.187 installed but unused in reachable code — planned for hero upgrade.
- Shared sections (About, Skills, Projects, Achievements, Tools, Contact) across Technical/Creative/Complete; creative adds RyzenShowcase, CampusTv, Events. Case studies embed interactive labs `RiscVExplorer` and `TerraGuardSimulator`; all content static in `portfolioData.js`.
- Performance constraints: target Intel Iris Xe + mobile. Plan: replace blur filters with pure gradients, cap WebGL DPR at 1.5, lazy-render 3D, `React.lazy` simulators, disable scrub pins <768px, WebP/srcset.
- Known dead code (orphaned, not yet removed pending approval): `Navbar.jsx`, `WelcomeScreen.jsx`, `FloatingVisuals.jsx`, `HolographicOrbitalUniverse.jsx`, `IdentitySelection.jsx`, `react.svg`, `vite.svg`.

## Open questions & assumptions

- No external social/GitHub links found in portfolio data — confirm whether intentional.
- Assumed portrait PNG's baked-in bright background is the primary glow cause (CSS mitigations alone insufficient) — needs asset verification.
- Awaiting user approval of the upgrade plan (order proposed: glow fix + hero first); nothing implemented yet.