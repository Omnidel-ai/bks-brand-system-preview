# BKS Leadership Asset Register

**Date:** 14 August 2026  
**Primary search:** GitHub BKS-related repositories  
**Rule:** Verified titles only. Do not invent portraits. Do not silently pick among conflicting official files or spellings.

## Open wording conflicts (do not resolve here)

| ID | Topic | Verified in this system today | Ram Sir visual-asset wording (14 Aug 2026) | Treatment |
| --- | --- | --- | --- | --- |
| CONF-SPELL-001 | Latin surname | **Chaudhary** (Krishan profile, WB English). Variant: **Choudhary** (Odisha). | **Chowdhury** | Third spelling recorded. Canonical Latin in `data/leadership.json` remains **Chaudhary** until Ram Sir closes the conflict. |
| CONF-TITLE-PRES-001 | Office title | **National President**, Bharatiya Krishak Samaj (`data/leadership.json`, live chapter sites). | **President**, Bharatiya Krishak Samaj (also the GitHub description of `asitsarkar-crypto/krishan-bir-chaudhary`) | Record both. Do not rewrite all BKS artifacts to “President” without a close. |
| CONF-TITLE-001 | Nibedita | Featured on Odisha photography; no BKS office title on chapter artifacts | — | Unchanged. Person-profile “State President, Odisha — Women Wing” is not printed as a BKS title. |
| CONF-HONORIFIC-001 | Honorific | **Mahacharya** / মহাচার্য | **Mahacharya Sourabh J. Sarkar — State President – West Bengal** | Title on BKS cards stays **State President, West Bengal**. En-dash vs comma is presentation, not a new office. |

## Krishan Bir Chaudhary — photographs

| ID | File | Size | Dimensions | SHA-256 prefix | Source | Status |
| --- | --- | --- | --- | --- | --- | --- |
| LEAD-PHOTO-K-001 | `public/assets/dr-krishan-bir-chaudhary.jpg` | 32,037 | 400×400 RGB | `4213bc48d563c9ca` | asitsarkar-crypto/bks-west-bengal-website `main` (commit `cde4b1c8`, 2026-08-10) | **VERIFIED** chapter leadership JPEG. Byte-identical to local `assets/leadership/krishan-bir-chaudhary.jpg`. |
| LEAD-PHOTO-K-002 | `assets/dr-krishan-bir-chaudhary.jpg` | 148,770 | 1284×1284 RGB | `19dd2ca51bb9b88a` | Rambadrinathan/bks-bangla `master` (commit `a9cd5971`, 2026-07-01); also on `claude/krishak-samaj-puja` | **SOURCE-SUPPLIED / PENDING VERIFICATION as higher-resolution original.** Same filename, different bytes. **Do not silently replace** K-001. |
| LEAD-PHOTO-K-003 | `public/icon-512.png` | 1,036,858 | 1024×1024 | `ccd52620972b356d` | asitsarkar-crypto/krishan-bir-chaudhary | Person-site icon. **Not** the BKS seal. **Not** the official leadership card photo. |

**In use on Brand System cards:** LEAD-PHOTO-K-001 only.  
**Not imported:** K-002 (pending which file is the official original).

## Mahacharya Sourabh J. Sarkar — photographs

| ID | File | Size | Dimensions | SHA-256 prefix | Source | Status |
| --- | --- | --- | --- | --- | --- | --- |
| LEAD-PHOTO-M-001 | `public/assets/mahacharya-sourabh-j-sarkar.jpg` | 63,431 | 520×520 RGB | `3704198ed912cb6d` | asitsarkar-crypto/bks-west-bengal-website `main` | **VERIFIED** chapter leadership JPEG. Byte-identical to local `assets/leadership/mahacharya-sourabh-j-sarkar.jpg`. |
| LEAD-PHOTO-M-002 | `assets/mahacharya-sourabh-j-sarkar-profile.pdf` / `-hindi.pdf` | 136,084 / 160,294 | PDF | — | Rambadrinathan/bks-bangla | Profile PDFs, not raster portraits. |
| LEAD-PHOTO-M-003 | `public/images/hero-portrait.jpg` | 279,143 | — | — | Omnidel-ai/Mahacharya-ji-website (private) | Size matches `assets/Mahacharya'ji/WhatsApp Image 2026-05-19 at 14.37.05.jpeg`. Person-layer photograph. **PENDING** for BKS cards. |
| LEAD-PHOTO-M-AI | `assets/Gemini_Generated_Image_*.png` and `assets/Mahacharya'ji/Gemini_Generated_Image_*.png` (~6–8 MB each) | — | — | — | Omnidel-ai/Mahacharya-ji-website | **AI. Do not use as official BKS portraits.** |
| LEAD-PHOTO-M-FIELD | `public/assets/mahacharya-field/*.jpg` (ox-plough, tractor, selfie) | 116,925–176,395 | — | — | WB staging | Field photography. **SOURCE-SUPPLIED / PENDING** as BKS leadership-card substitutes. May be used later as chapter documentary, not as a second official headshot. |

**In use on Brand System cards:** LEAD-PHOTO-M-001 only.

## Nibedita Nayak Baliarsingh

| ID | File | Size | Dimensions | SHA prefix | Source | Status |
| --- | --- | --- | --- | --- | --- | --- |
| LEAD-PHOTO-N-001 | `public/assets/hero-chaudhary-nibedita.jpg.jpeg` | 133,051 | 1600×900 | `a1d33a20071847a1` | WB staging `main` (absent on staging branch `cursor/bks-wb-presence-staging-be1e`) | **VERIFIED** as the joint Odisha photograph already in `assets/photography/krishan-nibedita-odisha.jpg`. Archive / chapter storytelling only. Not a dedicated official portrait. |
| LEAD-PHOTO-N-002 | `public/images/face-portrait.png`, `hero-portrait.png` | 635,764 / 95,053 | — | — | asitsarkar-crypto/nibedita-nayak-profile | Person-layer. **PENDING APPROVAL** for BKS chrome. CONF-TITLE-001 still applies. |

Dedicated BKS headshot for Nibedita: **ASSET REQUIRED**.

## Other named people (not auto-imported)

| File | Repo | Status |
| --- | --- | --- |
| `public/assets/arjun-avatar.jpg` (76,190 B) | WB staging | **PENDING** — not a verified BKS office portrait |
| `public/assets/jayanta-chakraborty.png` (782,522 B) | WB staging | **PENDING** — identity/role not in `data/leadership.json` |
| Facebook-style numbered JPGs in `public/assets/` | WB staging | **PENDING** — untitled social dumps |
| ~25 `WhatsApp Image/Video 2026-08-10*` at WB **repo root** (not under `public/`) | WB staging | **SOURCE-SUPPLIED / PENDING VERIFICATION.** Not official portraits without captions. Do not treat as brand assets. |
| `public/photos/03-mahacharya.jpg` and group/field set | krishan-bir-chaudhary | Person-site event photography. **PENDING** for BKS. |
| `public/photos/09-olivier-jager.png` | krishan-bir-chaudhary | Not BKS leadership. |
| Subhasis Ghosh | — | **ASSET REQUIRED** — verified Outreach Head, no photograph in searched repos |
| Paschim Medinipur members (Buddhadeb Patra, Rajib Lochan Dey, Apurba Bera) | — | Names verified; **no photographs**; designations **NOT PUBLISHED** |

## Appointment / documentary (chapter evidence, not identity)

Present in both WB staging and archived bangla (sizes match unless noted):

- `appointment-chaudhary-sourabh-reena-02.jpeg` (179,134)
- `appointment-group-delegation-01.jpeg` (140,223)
- `appointment-letter-english.jpeg` — **conflict:** WB 95,426 vs bangla 76,810 — do not silently pick
- `appointment-plaque.png` (2,685,076)
- `hero-plant-presentation-social-v3.jpeg` (290,567)
- `meeting-with-bks.jpeg` (193,010)
- bangla-only: `appointment-chaudhary-sourabh-reena-04.jpeg` (109,477); duplicate `hero-plant-presentation.jpeg`

These document the 30 June 2026 appointment. They are **not** the Logo Unit and **not** leadership-card headshots.

## Titles used on BKS artifacts (unchanged)

| Person | Printed title | Photo in Brand System |
| --- | --- | --- |
| Shri Krishan Bir Chaudhary | National President, Bharatiya Krishak Samaj | LEAD-PHOTO-K-001 |
| Mahacharya Sourabh J. Sarkar | State President, West Bengal, Bharatiya Krishak Samaj | LEAD-PHOTO-M-001 |
| Smt. Nibedita Nayak Baliarsingh | Featured Odisha leadership — **no BKS office title** | Joint photograph LEAD-PHOTO-N-001 in archive only |
| Subhasis Ghosh | Outreach Head, West Bengal | **ASSET REQUIRED** |

## WEST BENGAL WEBSITE — ASSET DISCOVERY

**Site:** https://bharatiyakrishaksamajbengal.org/leadership (and home, appointment). Language UI: EN/HI/BN select; `/en/leadership` is 404.

### Names and titles as displayed (not corrected)

| Location | Wording on the site | Brand System today | Ram Sir latest instruction | Status |
| --- | --- | --- | --- | --- |
| Home hero (BN) | জাতীয় সভাপতি শ্রী কৃষ্ণ বীর চৌধুরী | National President · Chaudhary | President · Chowdhury | **OPEN CONFLICT — RAM SIR APPROVAL REQUIRED** |
| Home gateway (BN) | জাতীয় সভাপতি **and** ভারতীয় কৃষক সমাজের **সভাপতি** on the same page | National President | President | **OPEN CONFLICT** (site uses both) |
| Home hero alt (English, even on BN HTML) | Shri Krishan Bir **Choudhary** | Chaudhary | Chowdhury | **OPEN CONFLICT** |
| `/leadership` (BN) | শ্রী কৃষ্ণ বীর চৌধুরী · জাতীয় সভাপতি, ভারতীয় কৃষক সমাজ · link text “Full National President profile” | National President · Chaudhary | President · Chowdhury | **OPEN CONFLICT** |
| `/leadership` (BN) | মহাচার্য সৌরভ জে. সরকার · পশ্চিমবঙ্গ রাজ্য সভাপতি · appointed 30 June 2026 | State President, West Bengal · Mahacharya | Mahacharya · State President – West Bengal | Aligned in role; spelling **Mahacharya** matches canonical here |
| Appointment captions | শ্রীমতী রীনা জি / শ্রীমতী রীনা জে. সরকার in group photos | Not a BKS office title in `leadership.json` | — | Person in official event photos; **no solo portrait file** |
| `/leadership` | সুভাশিস ঘোষ · আউটরিচ | Outreach Head | — | Title present; photograph **ASSET REQUIRED** |

Do not rewrite Brand System cards to Choudhary, Chowdhury, or President from this site.

### Photographs

- Krishan 400×400 and Mahacharya 520×520 on this host: **VERIFIED — MATCHED** to local + GitHub WB.
- Reena: group appointment JPEGs only (**CANDIDATE** event use). Solo: **ASSET REQUIRED**.
- New 640×640 member portraits (Patra, Dey, Bera): **CANDIDATE — RAM SIR REVIEW**. Still no published designations.
