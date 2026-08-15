# CHANGELOG

All notable changes to the BKS Master Brand System are recorded here. Do not silently overwrite rules.

## 1.3.1 — 2026-08-15

- Status: DRAFT — PROVISIONAL — PENDING RAM SIR REVIEW
- Extends v1.3.0. Does not redraw the seal, does not invent photographs, does not close open spelling or title conflicts
- Checkpoints: `_checkpoints/v1.3.1-pre-provisional-assets/` then `_checkpoints/v1.3.1-post-provisional-assets/`
- Controlled layer `assets/provisional/` copies selected CANDIDATE files for demonstration. Discovered originals stay in `assets/discovered/`
- Canonical RGB seal `assets/logos/bks-logo.png` (SHA `65efd92f4adf6621`) preserved. Live RGBA 1024 stored as `bks-seal-live-rgba-candidate.png`
- Brand archive shows verified Krishan 400×400 and Mahacharya 520×520; Nibedita 800×1000 and Reena group photo are labelled provisional
- Document: `BKS-PROVISIONAL-ASSET-INTEGRATION.md`
- Campaign `index.html` unchanged as a payload. Production BKS sites untouched

## 1.3.0 — 2026-08-15

- Status: DRAFT — PENDING APPROVAL
- Extends v1.2.0; does not redraw the seal, does not invent photographs, does not close open conflicts
- Checkpoints: `_checkpoints/v1.3.0-pre-visual-assets/` (copy of v1.2.0-post-hardening) then `_checkpoints/v1.3.0-post-visual-assets/`
- GitHub was the primary visual-asset search. Canonical 1024 seal is **not** in searched repos. Header unit and WB leadership JPEGs hash-match local files
- Documents: `BKS-VISUAL-ASSET-AUDIT.md`, `BKS-LEADERSHIP-ASSET-REGISTER.md`, `BKS-LOGO-UNIT-SOURCE-OF-TRUTH.md`
- Recorded, not resolved: CONF-SPELL-001 now includes **Chowdhury**; new CONF-TITLE-PRES-001 (President vs National President)
- Brand archive shows seal → leadership → chapter unit → campaign derived-96 hierarchy. Subhasis Ghosh portrait marked ASSET REQUIRED
- Not imported: Gemini AI images, WhatsApp dumps, Puja 2025, KarmYog/OmniDEL marks, bangla 1284×1284 Krishan JPEG
- Campaign `index.html` unchanged as a payload: still no archive photography CSS `url()`
- Isolated demo not published. Production BKS sites untouched

## 1.2.0 — 2026-08-14

- Status: DRAFT — PENDING APPROVAL
- Extends v1.1.0; does not replace seal, digital palette, campaign meaning, or chapter architecture
- Checkpoints: `_checkpoints/v1.2.0-pre-hardening/` then `_checkpoints/v1.2.0-post-hardening/`
- **Phase 3 (hardening):** smallest safe split of public campaign vs Brand System archive — `index.html` (Krishak Samaj) and `brand.html` (archive). Same tokens, same seal, no new framework
- Campaign first-paint no longer downloads the 1.18 MB canonical PNG, Odisha photography CSS, or archive demo widgets
- Derived OG / JSON-LD image: `bks-logo-256.png` (not a second mark)
- Mode switch is two real documents with `aria-current`
- Accessibility: language buttons only receive `aria-pressed`; campaign `main` carries `lang`; Support remains a non-button coming-soon status
- Open decisions unchanged: CONF-CAMPAIGN-001, CONF-CONST-001, CONF-PUJA-001
- **Phase 4 (review):** `PHASE-4-RAM-REVIEW.md`, `APPROVAL-REGISTER.md`, `PHASE-4-FINAL-REVIEW.md`. No redesign. One Bengali string hygiene fix (P4-C1: “Support পাতা” → “সহায়তার পাতা”). Isolated demo not published.

## 1.1.0 — 2026-08-14

- Status: DRAFT — PENDING APPROVAL
- Extends v1.0.0; does not replace seal, digital palette, or chapter architecture
- Checkpoint: `_checkpoints/v1.0.0-pre-campaign/` then `_checkpoints/v1.1.0-pre-refinement/` / `v1.1.0-post-refinement/`
- Added Krishak Samaj / integrated farming campaign layer (West Bengal) as a second portal mode
- **Phase 2:** critique-first UX refinement — replaceable WB hero slot (no Odisha campaign ground), selected hero P2-A, EN/BN farmer layer, how-it-works EXAMPLE flow, six participation paths, donor coming-soon, geography marked future architecture, derived 96/256 seal assets for performance
- Durga Puja 2026 treated as seasonal gathering chip, not a festival brand (CONF-PUJA-001 open)
- Research brief + source register for IFS in West Bengal (ICAR, BCKV, KVK, NABARD/FPO, GoWB, ECI)
- Farmer and donor journeys; no live donations; no production AI/voice-agent/database wiring
- 5,000 farmer / ₹1 lakh concept labelled PROPOSED; 294 ACs verified vs ~295 discussion approximation (CONF-CAMPAIGN-001, CONF-CONST-001 open)
- OmniSocial contract extended (V11–V14) but still not connected
- Local logo source path removed from `data/brand.json` (safety)

## 1.0.0 — 2026-08-14

- Status: DRAFT — PENDING APPROVAL
- First offline source of truth portal
- Inventory of local artifacts, live chapter sites, GitHub (including Omnidel-ai org), and supplied logo
- Canonical seal documented from `bks-logo.png` (1024×1024) with sampled logo pigments
- Canonical digital tokens taken from West Bengal production-matched CSS
- State layer for WB (active), Odisha (companion), Karnataka/Maharashtra (empty)
- Leadership layer with verified titles only; conflicts flagged
- OmniSocial contract specified, not connected
- Production chapter sites not modified
