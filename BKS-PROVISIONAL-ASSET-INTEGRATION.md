# BKS — Provisional asset integration

**Date:** 15 August 2026  
**Brand System version:** 1.3.1  
**Status:** PROVISIONAL — PENDING RAM SIR REVIEW  
**Rule:** Work now. Correct later after Ram Sir review. Preserve provenance. Preserve reversibility.

This pass does **not** close the eight grouped decisions in `BKS-RAM-SIR-ASSET-REVIEW.md`. Candidate files are copied into a controlled layer and labelled. They are not canonical.

Checkpoints:

- Pre: `_checkpoints/v1.3.1-pre-provisional-assets/`
- Post: `_checkpoints/v1.3.1-post-provisional-assets/`

---

## Layer map

| Layer | Role |
| --- | --- |
| `assets/discovered/` | Staged originals from the six-source audit. Not deleted. Not overwritten. Not served by `brand.html`. |
| `assets/provisional/` | Copies only. Demonstration set for the Brand System hierarchy. Every file is provisional unless later approved. |
| `assets/logos/` | Canonical RGB seal, header unit, derived 96 / 256. Untouched. |
| `assets/leadership/` | Krishan 400×400 and Mahacharya 520×520. Untouched. |
| `assets/photography/` | Joint Krishan + Nibedita 1600×900. Untouched. |

Manifest: `assets/provisional/manifest.json` (also mirrored as `data/provisional-assets.json`).

---

## Assets integrated (VERIFIED — MATCHED)

Already in the Brand System before this pass. Still in use. Not replaced.

| ID | Asset | Path | Dims | SHA-16 | Use |
| --- | --- | --- | --- | --- | --- |
| BKS-A-001 | RGB circular seal | `assets/logos/bks-logo.png` | 1024×1024 | `65efd92f4adf6621` | Canonical master |
| BKS-C-001 | Header / letterhead unit | `assets/logos/bks-logo-unit.png` | 632×898 | `8f329a4d5b27e1a8` | Approved variant, not the disc |
| BKS-A-003 | Derived 96 | `assets/logos/bks-logo-96.png` | 96×96 | (derived) | Favicon / campaign header |
| BKS-A-004 | Derived 256 | `assets/logos/bks-logo-256.png` | 256×256 | (derived) | OG |
| BKS-D-001 | Krishan Bir Chaudhary | `assets/leadership/krishan-bir-chaudhary.jpg` | 400×400 | `4213bc48d563c9ca` | Leadership card |
| BKS-E-001 | Mahacharya Sourabh J. Sarkar | `assets/leadership/mahacharya-sourabh-j-sarkar.jpg` | 520×520 | `3704198ed912cb6d` | Leadership card |
| BKS-F-002 | Joint Krishan + Nibedita | `assets/photography/krishan-nibedita-odisha.jpg` | 1600×900 | `a1d33a20071847a1` | Storytelling photograph |

---

## Assets used provisionally

Copied from `assets/discovered/` into `assets/provisional/`. Shown in `brand.html` with **PROVISIONAL — PENDING RAM SIR REVIEW**. Not labelled canonical.

| ID | Asset | Provisional path | SHA-16 | Why it is shown |
| --- | --- | --- | --- | --- |
| BKS-A-002 | Live RGBA 1024 seal | `seals/bks-seal-live-rgba-candidate.png` | `119b25fe27c91fbd` | Side-by-side with RGB master. Filename deliberately not `bks-logo.png`. |
| BKS-F-001 | Nibedita 800×1000 | `leadership/nibedita-nayak-baliarsingh.jpg` | `8fab0f7efb9dd53a` | Completes the Odisha leadership card. No BKS office title printed. |
| BKS-E-002 | Reena in group appointment photo | `leadership/appointment-chaudhary-sourabh-reena.jpg` | `67ff82bd8393991b` | Only available frame. Not a solo portrait. |
| BKS-G-001 | Buddhadeb Patra | `members/buddhadeb-patra.jpg` | `1d479ae7d4534e57` | Named member. No designation. |
| BKS-G-002 | Rajib Lochan Dey | `members/rajib-lochan-dey.jpg` | `5936f5c3426df8c5` | Named member. No designation. |
| BKS-G-003 | Apurba Bera | `members/apurba-bera.jpg` | `9e92397318f4df97` | Named member. No designation. |
| BKS-I-001 | Appointment delegation | `documentary/appointment-delegation.jpg` | `80976ebc474cec9e` | Chapter event still |
| BKS-I-003 | Sapling presentation | `documentary/sapling-presentation.jpg` | `4b417a2b55cc1b1f` | Organisational activity |
| BKS-J-001 | Mahacharya tractor plough | `documentary/mahacharya-tractor-plough.jpg` | `f08eaecb0bc913b1` | Field documentary, not a second headshot |
| BKS-F-003 | Odisha letter handover | `chapter/odisha-letter-handover.jpg` | `836eaf1b91878b6d` | Chapter unit example |

---

## Assets staged but unused

Remain in `assets/discovered/` only. Not copied into the Brand System serving layer.

- Remaining West Bengal field / activity photographs (combine, solar, poultry, sesame, and the rest of BKS-J-WB)
- Appointment meeting still (BKS-I-002), plaque (BKS-I-004), extra appointment frames
- Mahacharya tractor document / selfie (BKS-J-002) and speaking-mic frames
- Krishan heritage / gallery historical PNG series
- Krishan event speaking portrait and 1284×1284 bangla JPEG
- Plantation Drive KY21C campus set
- Press clippings and mention scans
- Krishan / Plantation shared event stills (Gadkari, lamp-lighting, Shikhar)
- Odisha Jagannath / story-group / Odisha Talks stills beyond the two used above

---

## Assets intentionally not used (DO NOT USE)

Never integrated. Never copied into `assets/provisional/`.

- Gemini / AI generated portraits
- WhatsApp dumps
- KarmYog / OmniDEL marks
- Wheat-shield `icon-512.png` (`ccd52620972b356d`)
- YouTube thumbnail JPEGs
- Sunrise Pure CSR stills
- `arjun-avatar.jpg`
- Olivier Jager PNG as BKS leadership

---

## Canonical assets preserved

Verified against SHA-256 after this pass:

- `assets/logos/bks-logo.png` — 1,185,375 B · SHA-16 `65efd92f4adf6621` — **not overwritten**
- `assets/logos/bks-logo-unit.png` — 637,767 B · SHA-16 `8f329a4d5b27e1a8` — **not overwritten**
- `assets/leadership/krishan-bir-chaudhary.jpg` — SHA-16 `4213bc48d563c9ca`
- `assets/leadership/mahacharya-sourabh-j-sarkar.jpg` — SHA-16 `3704198ed912cb6d`
- Public campaign `index.html` and `styles/campaign.css` — not redesigned; campaign CSS still has no `url()`

The RGBA candidate is stored only as `assets/provisional/seals/bks-seal-live-rgba-candidate.png`.

---

## Logo / seal conflicts preserved

| Conflict | Treatment |
| --- | --- |
| RGB 1024 vs RGBA 1024 | Both shown. RGB remains canonical. RGBA labelled provisional. Not merged. |
| 632×898 GitHub unit vs WB live filename `bks-logo-unit.png` | Documented as a filename collision. The live WB file is the RGBA seal, not the unit. |
| Wheat shield `icon-512.png` | DO NOT USE |

See `BKS-LOGO-ASSET-COMPARISON.md`.

---

## Leadership / title conflicts preserved

Printed wording stays source-specific. Variants marked **PENDING RAM SIR APPROVAL**. Historical/source material was not rewritten for consistency.

| ID | Conflict | Printed in this pass |
| --- | --- | --- |
| CONF-SPELL-001 | Chaudhary / Choudhary / Chowdhury | Latin **Chaudhary** (profile site). Variants recorded, not resolved. |
| CONF-TITLE-PRES-001 | President / National President / জাতীয় সভাপতি / সভাপতি | Cards keep **National President**. Bengali source variants untouched. |
| CONF-TITLE-001 | Nibedita BKS office title | Not printed. Resume “State President, Odisha — Women Wing” stays off cards. |
| CONF-HONORIFIC-001 | Mahacharya | Canonical Mahacharya / মহাচার্য |

See `BKS-LEADERSHIP-TITLE-CONFLICTS.md`.

---

## Missing assets (placeholders only)

| ID | Missing | Treatment |
| --- | --- | --- |
| BKS-M-001 | Subhasis Ghosh official portrait | Empty `photo-missing` slot |
| BKS-M-002 | Reena J. Sarkar solo portrait | Group photograph only, labelled provisional |
| BKS-M-003 | Official SVG / vector seal | Table row ASSET REQUIRED |
| BKS-M-004 | Monochrome / reversed seal | Table row ASSET REQUIRED |
| BKS-M-005 | English / Bengali / Odia lettered lockups | Table row ASSET REQUIRED |
| BKS-M-006 | Karnataka chapter visuals | Empty chapter card |
| BKS-M-007 | Maharashtra chapter visuals | Empty chapter card |

Nothing was fabricated.

---

## Expected future corrections (after Ram Sir)

1. Approve or reject the live RGBA seal as a production variant (Decision 4 in the review pack).
2. Approve or reject the Nibedita 800×1000 as the Odisha card face (Decision 3).
3. Supply or waive Reena solo and Subhasis portraits.
4. Close CONF-SPELL-001 and CONF-TITLE-PRES-001 without silent rewriting of historical pages.
5. Decide which remaining documentary / heritage files may enter the photography library.
6. If any provisional file is rejected, delete only the copy in `assets/provisional/` and revert the `brand.html` reference. Discovered originals stay.

---

## Files changed (this pass)

- `brand.html` — v1.3.1 archive presentation
- `styles/brand-system.css` — provisional badge, logo compare, documentary grid, member row
- `data/leadership.json` — photo notes; Reena record with empty designations; member photo paths
- `data/provisional-assets.json` — machine-readable copy of the layer manifest
- `assets/provisional/**` — controlled copies
- `CHANGELOG.md`
- `BKS-PROVISIONAL-ASSET-INTEGRATION.md` (this file)
- Register / review addenda
- `_qa/p131-provisional-audit.py`, `_qa/p131-capture.cjs`

## Files untouched (production safety)

- Public campaign `index.html`
- Production BKS sites, Purulia, Vatika, Biophilic
- Supabase, OmniSocial
- `assets/logos/bks-logo.png`
- `assets/discovered/` originals
- Canonical leadership JPEGs (bytes unchanged)

---

## Tests (this pass)

All passed:

- `_qa/p131-provisional-audit.py` — hashes, dimensions, copy integrity, no serving-layer duplicate image names, campaign CSS still has no `url()`
- `_qa/p3-tests.py` — JSON, IDs, asset existence, secrets, links
- `_qa/p4-audit.py` — canonical seal still `65efd92f4adf6621`; RGBA candidate still `119b25fe27c91fbd` and not equal to the master

Browser QA (Playwright, Edge, `http://127.0.0.1:8770`):

- Visible images loaded; no broken `src` on active panels
- No horizontal overflow at 375 or 1280
- Campaign page screenshot confirms the public document was not redesigned

Screenshots in `_qa/`:

- `v131-brand-overview-1280.png` / `v131-brand-overview-375.png`
- `v131-brand-logo-1280.png` / `v131-brand-logo-375.png`
- `v131-brand-leadership-1280.png` / `v131-brand-leadership-375.png`
- `v131-brand-photography-1280.png` / `v131-brand-photography-375.png`
- `v131-brand-assets-1280.png` / `v131-brand-assets-375.png`
- `v131-campaign-1280.png`
- Report: `_qa/v131-capture.json`
