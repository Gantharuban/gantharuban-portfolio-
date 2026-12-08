# Project memory

## Product intent & audience

- Developer portfolio for Gantharuban S; premium, cinematic experience (not template look), targeting technical + creative audiences.
- User works iteratively: full audit + approval before modifications; phases approved one at a time.

## Brand personality & voice

- Cinematic, high-craft, premium storytelling; "composed lighting" over generic glow; film metaphors (curtains, shutters, horizon lines) on-brand.

## Visual design & UX direction

- Dark obsidian palette: `#100e0d` background, gold `#c69b51` (engineer), crimson `#8d2929` (creator). Fonts: Cormorant Garamond, DM Sans, Manrope.
- Existing language: multi-layer curtain transitions, dual-hemisphere split screen, letter-by-letter name reveals, 3-column horizon bar, schematic SVGs in case studies.
- Portrait asset finding: `hero-character.png` is a transparent cutout with intentional warm rim light; prior white/yellow halo was CSS-generated, not baked in. Original pixels preserved.
- Hero now: Three.js depth field behind existing portrait — pointer-reactive camera, particles, layered perspective lines, controlled cinematic lighting; no orbital rings/planets/hands.
- Anti-patterns removed: blur glow blobs, portrait drop-shadow, radial mask halo. No white lighting/flash effects.
- Fallbacks: static hero for mobile, weak GPU, no WebGL, reduced-motion, data-saver.
- Remaining planned upgrades (Phase 2+, not yet approved in detail): GSAP ScrollTrigger storytelling, scrubbed RISC-V pipeline / rover assembly, horizontal case-study gallery, split-text headlines, shutter-style route reveals, 8px spacing rhythm.

## Decisions, constraints & rationale

- Stack: React 19.3 + Vite 8, plain JS/JSX, no TypeScript, no react-router — custom context router in `src/router/` (pathname + hash, back/forward sync). Routes: `/` Welcome → `/explore` → `/technical`, `/creative`, `/complete`, `/project/:id`.
- GSAP 3.15 + ScrollTrigger, Lenis 1.3. Three.js 0.187 now used (Phase 1) via `src/components/ImmersiveHeroScene.jsx`, dynamically imported after desktop/WebGL check to code-split it out of fallback bundles.
- Phase 1 (approved, implemented): glow elimination + immersive 3D hero. Modified: `ImmersiveHeroScene.jsx` (new scene, DPR ≤1.5, visibility pausing, resource cleanup), `WelcomePage.jsx` (scene integration), `redesign.css` (glow/shadow removal, dark edge blending). Build + lint pass.
- Explicit Phase 1 constraints (likely persist): no rebuild from scratch, no routing changes, no content removal, Engineer/Creator pages and curtain transitions untouched, no fake stats/metadata.
- Performance targets: Intel Iris Xe + mobile; gradients over blur filters, capped DPR, lazy simulators (`React.lazy`), disable scrub pins <768px, WebP/srcset still pending for other assets.
- Shared sections (About, Skills, Projects, Achievements, Tools, Contact) across Technical/Creative/Complete; creative adds RyzenShowcase, CampusTv, Events. Interactive labs `RiscVExplorer`, `TerraGuardSimulator`; content static in `portfolioData.js`.
- Dead code still orphaned pending approval: `Navbar.jsx`, `WelcomeScreen.jsx`, `FloatingVisuals.jsx`, `HolographicOrbitalUniverse.jsx`, `IdentitySelection.jsx`, `react.svg`, `vite.svg`.

## Open questions & assumptions

- No external social/GitHub links in portfolio data — confirm intentional.
- Live interactive browser verification of the new hero not yet done; outstanding check.
- Phase 2 scope not yet detailed — awaiting user approval before starting.