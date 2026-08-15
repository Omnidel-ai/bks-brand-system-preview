# BKS Master Visual Asset Register

**Date:** 15 August 2026  
**Method:** Cross-check of six known sources only. SHA-256 on originals. Optimizer `/_next/image` thumbs excluded.  
**Promotion rule:** only **VERIFIED — MATCHED** may enter Brand System automatically. This pass promoted **0** new files.

| Source | Role | Originals kept |
| --- | --- | --- |
| 1. https://bharatiyakrishaksamajbengal.org/ | West Bengal chapter | Prior 56-file inventory, re-hashed |
| 2. https://krishan-bir-chaudhary.vercel.app/ | National President / President person site | 70 originals |
| 3. https://bks-orissa.vercel.app/ | Odisha chapter | 9 originals |
| 4. https://bks-ky21c-plantation-drive.vercel.app/ | Joint BKS × KY21C drive | 30 originals |
| 5. GitHub BKS repos (prior audit) | Unit, headshots, bangla 1284, WhatsApp, Gemini | Not re-downloaded |
| 6. Local Brand System | Canonical logos + 2 headshots + joint archive photo | In `assets/logos`, `assets/leadership`, `assets/photography` |

Scan: **183** files → **144** unique SHA-256 (`_qa/cross-index.json`).

**v1.3.1 addendum:** selected **CANDIDATE** files were copied into `assets/provisional/` so the Brand System hierarchy can be demonstrated. Status remains **CANDIDATE — RAM SIR REVIEW** / **PROVISIONAL**. This is not a canonical promotion. See `BKS-PROVISIONAL-ASSET-INTEGRATION.md`.

Status vocabulary (exactly one per row):  
**VERIFIED — MATCHED** · **VERIFIED — NEW** · **CANDIDATE — RAM SIR REVIEW** · **PENDING VERIFICATION** · **ASSET REQUIRED** · **DO NOT USE**

---

## A. Canonical logo

### BKS-A-001 — circular seal, RGB master

| Field | Value |
| --- | --- |
| Asset ID | BKS-A-001 |
| Person / subject | Bharatiya Krishak Samaj circular seal |
| Source | Local Brand System; also Plantation Drive |
| Original URL | https://bks-ky21c-plantation-drive.vercel.app/logos/bks-logo.png |
| Local path | `assets/logos/bks-logo.png` (canonical) · staged copy `assets/discovered/plantation-drive/logos__bks-logo.png` |
| Dimensions | 1024×1024 |
| Format | PNG · RGB · no alpha |
| SHA-256 | `65efd92f4adf6621ffdd75e744913fcaa3cfe66026ea232269e437257a891c88` |
| Status | **VERIFIED — MATCHED** |
| Recommended usage | National seal. All chapters. Do not load this 1.18 MB file on the public campaign (use derived 96). |
| Notes | Not in GitHub. First live duplicate found on Plantation Drive. |

### BKS-A-002 — circular seal, live RGBA generation

| Field | Value |
| --- | --- |
| Asset ID | BKS-A-002 |
| Person / subject | Circular seal — **different generation** from A-001 |
| Source | West Bengal, Odisha, Krishan profile (byte-identical) |
| Original URL | https://bharatiyakrishaksamajbengal.org/assets/bks-logo.png · https://bks-orissa.vercel.app/assets/bks-logo.png · https://krishan-bir-chaudhary.vercel.app/logos/bks-logo.png |
| Local path | `assets/discovered/west-bengal-site/seal/bks-logo.png` (and same SHA under WB `logo/`, Odisha, Krishan) |
| Dimensions | 1024×1024 |
| Format | PNG · **RGBA** · transparent outside disc |
| SHA-256 | `119b25fe27c91fbd0737a07ddffbcea7f83e287a4368479fc75a34838a34aeed` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Do not overwrite A-001. Staging only. |
| Notes | Disc-only RGB mismatch **99.989%** vs A-001. Green outer ring, black type, silhouette farmer. WB also serves this file as `bks-logo-unit.png`. |

### BKS-A-003 / BKS-A-004 — derived 96 and 256

| Asset ID | Path | Dims | SHA-256 | Status | Use |
| --- | --- | --- | --- | --- | --- |
| BKS-A-003 | `assets/logos/bks-logo-96.png` | 96×96 RGBA | `cfc03eba9fc6e6eb78d8a4988ec55904f989febf6b5a09b637b0b5ca92988cad` | **VERIFIED — MATCHED** | Campaign favicon / header |
| BKS-A-004 | `assets/logos/bks-logo-256.png` | 256×256 RGBA | `4819d6409cc334b9b579f451f5d45fd6b15175ca08773614248b40522941aa15` | **VERIFIED — MATCHED** | OG / share |

---

## B. Seal

A-001 **is** the seal. No separate SVG/mono master exists (**ASSET REQUIRED**, see M).

ICON-SHIELD (`icon-512.png`, SHA `ccd52620972b356d43bc0effcbba397a03b93934788274dcfe769036dd6e3e30`, 1024×1024 RGB, Krishan + Plantation): wheat shield. **DO NOT USE** as BKS seal.

---

## C. Logo unit

### BKS-C-001 — header / letterhead unit (RGB)

| Field | Value |
| --- | --- |
| Asset ID | BKS-C-001 |
| Person / subject | Affiliation card: Reg. S/60440/2007 + circular seal + red Hindi lockup |
| Source | Local; GitHub WB + bangla (prior audit, same SHA) |
| Original URL | GitHub `public/assets/bks-logo-unit.png` (WB staging) |
| Local path | `assets/logos/bks-logo-unit.png` |
| Dimensions | 632×898 |
| Format | PNG · RGB |
| SHA-256 | `8f329a4d5b27e1a8eda98fad3c62b7692bbe3f747f7ca69a6ce2d2a3e8ea4573` |
| Status | **VERIFIED — MATCHED** |
| Recommended usage | Digital header 48px box. Not the 1024 master. |
| Notes | Not a tight disc crop. |

### BKS-C-002 — same unit, RGBA encode

| Field | Value |
| --- | --- |
| Asset ID | BKS-C-002 |
| Source | Krishan profile |
| Original URL | https://krishan-bir-chaudhary.vercel.app/logos/bks-logo-unit.png |
| Local path | `assets/discovered/krishan-profile/logos__bks-logo-unit.png` |
| Dimensions | 632×898 |
| Format | PNG · RGBA · 541,450 bytes |
| SHA-256 | `dcc36f8edde72654cf3eced45d4e4f0d20b6ce3ad2fcf0b5b7b4791b37af10b8` |
| Status | **VERIFIED — MATCHED** (encoding of C-001) |
| Recommended usage | Do not replace C-001. Pixel identity after RGBA convert: **0** differing pixels. |
| Notes | **different encoding**, same artwork. |

WB live `/assets/bks-logo-unit.png` is **A-002**, not C-001. Recorded as filename collision under A-002.

---

## D. National leadership

### BKS-D-001 — Krishan Bir Chaudhary, chapter headshot (in use)

| Field | Value |
| --- | --- |
| Asset ID | BKS-D-001 |
| Person / subject | Krishan Bir Chaudhary / Choudhary / Chowdhury (spelling **open**) |
| Source | Local; WB live; Odisha live; GitHub WB |
| Original URL | https://bharatiyakrishaksamajbengal.org/assets/dr-krishan-bir-chaudhary.jpg · https://bks-orissa.vercel.app/assets/dr-krishan-bir-chaudhary.jpg |
| Local path | `assets/leadership/krishan-bir-chaudhary.jpg` |
| Dimensions | 400×400 |
| Format | JPEG · RGB · 32,037 bytes |
| SHA-256 | `4213bc48d563c9ca66d4388ad2e29a7c68fe50ca86543edcb3d7024d39faa59c` |
| Status | **VERIFIED — MATCHED** |
| Recommended usage | Brand System leadership card until Ram Sir picks a higher-res original. |
| Notes | **Best provenance** for current office portrait. Not on Krishan person site as this JPEG. Titles conflict — see `BKS-LEADERSHIP-TITLE-CONFLICTS.md`. |

### BKS-D-002 — Krishan 1284×1284 (GitHub bangla only)

| Field | Value |
| --- | --- |
| Asset ID | BKS-D-002 |
| Person / subject | Same filename as D-001, **different bytes** |
| Source | GitHub `Rambadrinathan/bks-bangla` `assets/dr-krishan-bir-chaudhary.jpg` |
| Original URL | GitHub (not on the four live hosts this pass) |
| Local path | **not imported** |
| Dimensions | 1284×1284 (prior audit) |
| Format | JPEG · 148,770 bytes |
| SHA-256 prefix | `19dd2ca51bb9b88a` |
| Status | **PENDING VERIFICATION** |
| Recommended usage | Do not silently replace D-001. |
| Notes | Higher resolution is not sufficient without a provenance close. |

### BKS-D-003 — Krishan speaking (event)

| Field | Value |
| --- | --- |
| Asset ID | BKS-D-003 |
| Person / subject | Krishan Bir Chaudhary at a conference; badge “SHRI DR. KRISHAN BIR CHAUDHARY” |
| Source | Krishan profile + Plantation Drive (shared SHA group with events set) |
| Original URL | https://krishan-bir-chaudhary.vercel.app/photos/events/portrait-speaking.png |
| Local path | `assets/discovered/krishan-profile/photos__events__portrait-speaking.png` |
| Dimensions | 640×960 |
| Format | JPEG bytes in a `.png` filename · 46,419 bytes |
| SHA-256 | `cce99cb488ea8933e99f13ad190f7075518430a406b1e6aa0ed9412b56360774` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Event / media. Not an automatic card replacement. |

### BKS-D-004 — OG composite (not a photograph)

| Field | Value |
| --- | --- |
| Asset ID | BKS-D-004 |
| Person / subject | Designed banner: “KRISHAN BIR CHAUDHARY” / “President, Bharatiya Krishak Samaj” |
| Source | Krishan + Plantation |
| Original URL | https://krishan-bir-chaudhary.vercel.app/og-default.png |
| Local path | `assets/discovered/krishan-profile/og-default.png` |
| Dimensions | 1536×1024 |
| Format | PNG · RGB · 1,641,912 bytes |
| SHA-256 | `7676e1c8441f989f09d18de9e82c9993334b43bc5fc48feed825dc82aa609fd7` |
| Status | **DO NOT USE** as portrait or seal |
| Recommended usage | Title-conflict evidence only. |

---

## E. West Bengal leadership

### BKS-E-001 — Mahacharya Sourabh J. Sarkar, official portrait (in use)

| Field | Value |
| --- | --- |
| Asset ID | BKS-E-001 |
| Person / subject | Mahacharya Sourabh J. Sarkar |
| Source | Local; WB live; Plantation `/photos/mahacharya/portrait-official.jpg` |
| Original URL | https://bharatiyakrishaksamajbengal.org/assets/mahacharya-sourabh-j-sarkar.jpg · https://bks-ky21c-plantation-drive.vercel.app/photos/mahacharya/portrait-official.jpg |
| Local path | `assets/leadership/mahacharya-sourabh-j-sarkar.jpg` |
| Dimensions | 520×520 |
| Format | JPEG · RGB · 63,431 bytes |
| SHA-256 | `3704198ed912cb6d72e36e0fdedce1365a6eb84d7d5345feb4ce651c8e0307a4` |
| Status | **VERIFIED — MATCHED** |
| Recommended usage | WB State President card. |
| Notes | Plantation alt: “Official portrait of Mahacharya Sourabh J. Sarkar”. |

### BKS-E-002 — Reena in appointment group

| Field | Value |
| --- | --- |
| Asset ID | BKS-E-002 |
| Person / subject | Krishan Bir Chaudhary, Mahacharya Sourabh J. Sarkar, Smt. Reena J. Sarkar |
| Source | WB + Plantation |
| Original URL | WB `appointment-chaudhary-sourabh-reena-02.jpeg` · Plantation `/photos/bks-wb/appointment-with-national-president.jpeg` |
| Local path | `assets/discovered/west-bengal-site/leadership/appointment-chaudhary-sourabh-reena-02.jpeg` |
| Dimensions | 1200×1600 |
| Format | JPEG · 179,134 bytes |
| SHA-256 | `67ff82bd8393991bfb25a9f2007b8f51f514059d366106c17c78046863d3dfd4` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Appointment documentary. Not a leadership-card headshot. |

### BKS-E-003 — Reena group variant `-04`

| Field | Value |
| --- | --- |
| Asset ID | BKS-E-003 |
| Source | WB live (also previously bangla) |
| Original URL | host path `appointment-chaudhary-sourabh-reena-04.jpeg` |
| Local path | `assets/discovered/west-bengal-site/leadership/appointment-chaudhary-sourabh-reena-04.jpeg` |
| Dimensions | 962×1280 |
| Format | JPEG · 109,477 bytes |
| SHA-256 | `3daaaefd80673d484364f5e973f35b574a4df90903106409f9556ac68327ffe5` |
| Status | **CANDIDATE — RAM SIR REVIEW** |

### BKS-E-004 — Subhasis Ghosh

| Field | Value |
| --- | --- |
| Asset ID | BKS-E-004 |
| Person / subject | Subhasis Ghosh, Outreach Head, West Bengal |
| Source | Name/title on WB `/leadership` only |
| Original URL | — |
| Local path | — |
| Dimensions | — |
| Format | — |
| SHA-256 | — |
| Status | **ASSET REQUIRED** |
| Recommended usage | Empty slot remains on `brand.html` until an official file is supplied. |

### BKS-E-005 — Mahacharya field (ox plough)

| Field | Value |
| --- | --- |
| Asset ID | BKS-E-005 |
| Source | WB live |
| Local path | `assets/discovered/west-bengal-site/leadership/mahacharya-ox-plough.jpg` |
| Dimensions | 704×397 |
| Format | JPEG · 116,925 bytes |
| SHA-256 | `dde96e7f38ebc89a621a357de15a804cb8d1440a677b3fa6158f877aabb85a24` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Field documentary. Not a card photo. |

Gemini AI portraits in `Omnidel-ai/Mahacharya-ji-website`: **DO NOT USE** (prior GitHub audit).

---

## F. Odisha leadership

### BKS-F-001 — Nibedita dedicated portrait

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-001 |
| Person / subject | Smt. Nibedita Nayak Baliarsingh |
| Source | Odisha chapter |
| Original URL | https://bks-orissa.vercel.app/assets/nibedita-portrait.jpg |
| Local path | `assets/discovered/odisha-site/assets__nibedita-portrait.jpg` |
| Dimensions | 800×1000 |
| Format | JPEG · RGB · 108,242 bytes |
| SHA-256 | `8fab0f7efb9dd53a975043c7d3164a04cb621752e9c830d18cf35f6658abf27f` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Best dedicated original. Identity labelled. **No BKS office title** on the source page. |
| Notes | Official provenance; usage on Brand System cards needs Ram Sir (`CONF-TITLE-001`). |

### BKS-F-002 — Joint Krishan + Nibedita (already archived)

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-002 |
| Person / subject | National President with Smt. Nibedita Nayak Baliarsingh |
| Source | Odisha live; local photography |
| Original URL | https://bks-orissa.vercel.app/assets/hero-chaudhary-nibedita.jpg |
| Local path | `assets/photography/krishan-nibedita-odisha.jpg` |
| Dimensions | 1600×900 |
| Format | JPEG · 133,051 bytes |
| SHA-256 | `a1d33a20071847a1b62c3dfb565a2d2d8b5134271429f6da37b1d006813cbbbd` |
| Status | **VERIFIED — MATCHED** |
| Recommended usage | Archive / chapter storytelling. Not a headshot. WB live 404 for this filename. |

### BKS-F-003 — Letter handover (wide)

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-003 |
| Person / subject | Krishan + Nibedita + four others, document handover; BKS mark visible on paper |
| Source | Odisha |
| Original URL | https://bks-orissa.vercel.app/assets/hero-letter-handover.jpg |
| Local path | `assets/discovered/odisha-site/assets__hero-letter-handover.jpg` |
| Dimensions | 2048×1152 |
| Format | JPEG · 236,306 bytes |
| SHA-256 | `836eaf1b91878b6d4f1e5b52bc5cdaef231cde6ca7d9e2d0a482a30c2a537d85` |
| Status | **CANDIDATE — RAM SIR REVIEW** |

### BKS-F-004 — Letter handover (mobile crop)

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-004 |
| Source | Odisha |
| Original URL | https://bks-orissa.vercel.app/assets/hero-letter-handover-mobile.jpg |
| Local path | `assets/discovered/odisha-site/assets__hero-letter-handover-mobile.jpg` |
| Dimensions | 1400×1120 |
| Format | JPEG · 259,920 bytes |
| SHA-256 | `e757967679e25f23eb3aa2f5d5d50029c5aa05ac1863c5bd74a078743411c5af` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Notes | Different crop of the handover scene — record both; do not auto-pick. |

### BKS-F-005 — Story letter group

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-005 |
| Source | Odisha |
| Original URL | https://bks-orissa.vercel.app/assets/story/story-letter-group.jpg |
| Local path | `assets/discovered/odisha-site/assets__story__story-letter-group.jpg` |
| Dimensions | 2048×1152 |
| Format | JPEG · 189,298 bytes |
| SHA-256 | `7e76ea8852d82223852f4a8887d5d0fe2a347f9fb2347e9dfb2e233c206e2a4c` |
| Status | **CANDIDATE — RAM SIR REVIEW** |

### BKS-F-006 — Jagannath / cultural setting

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-006 |
| Source | Odisha |
| Original URL | https://bks-orissa.vercel.app/assets/story/story-jagannath.jpg |
| Local path | `assets/discovered/odisha-site/assets__story__story-jagannath.jpg` |
| Dimensions | 916×960 |
| Format | JPEG · 109,149 bytes |
| SHA-256 | `4b1845616fe386277bb7acc8f48329d16e8f51ec4225fcee20d26a5a5cd8cf51` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Notes | Alt on site: National President in an Odisha cultural setting. |

### BKS-F-007 — Odisha Talks still

| Field | Value |
| --- | --- |
| Asset ID | BKS-F-007 |
| Source | Odisha `/media` |
| Original URL | https://bks-orissa.vercel.app/assets/media-odisha-talks.jpg |
| Local path | `assets/discovered/odisha-site/assets__media-odisha-talks.jpg` |
| Dimensions | 640×480 |
| Format | JPEG · 69,717 bytes |
| SHA-256 | `b9242526c788bcff4e8c525a2acb78960c08cf3d6ff6334fd9df06e6d0bc4804` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Recommended usage | Media citation still, not identity. |

Odisha Krishan headshot = **BKS-D-001** (not a second portrait).

---

## G. Other state leadership

Karnataka / Maharashtra chapter sites and repos: **none found**. **ASSET REQUIRED** as a class (empty chapters by design).

WB Paschim Medinipur members (not state presidents):

| Asset ID | Person | Path | Dims | SHA-256 | Status |
| --- | --- | --- | --- | --- | --- |
| BKS-G-001 | Buddhadeb Patra | `assets/discovered/west-bengal-site/other/buddhadeb-patra.jpg` | 640×640 | `1d479ae7d4534e5795bc9b9bd9b1fd5a05f020577b41dada1b645ebd599a6ca4` | **CANDIDATE — RAM SIR REVIEW** — 2018 biodata confirms identity, **no BKS title** |
| BKS-G-002 | Rajib Lochan Dey | `.../rajib-lochan-dey.jpg` | 640×640 | `5936f5c3426df8c5d2eb92fcf62f5871b995b7658be48120a84f878a11ca013d` | **CANDIDATE — RAM SIR REVIEW** — 2018 biodata confirms identity, **no BKS title** |
| BKS-G-003 | Apurba Bera | `.../apurba-bera.jpg` | 640×640 | `9e92397318f4df979d87c84b53887ef573d405f51f8dd6b46773c2488480a1c2` | **CANDIDATE — RAM SIR REVIEW** |
| BKS-G-004 | Jayanta Chakraborty | `.../leadership/jayanta-chakraborty.png` | 800×800 | `7e1685ede381a024d11e3933decd9066ca2d7e384903ed42cf5f2b3199185007` | **PENDING VERIFICATION** |
| BKS-G-005 | arjun-avatar | `.../leadership/arjun-avatar.jpg` | 512×512 | `1b132bf62519b37225089a25ae2ce5f5b65b6952af814df42c549432a066b97b` | **DO NOT USE** as BKS office portrait |

---

## H. Historical BKS

**Series BKS-H-ARCHIVE** — Krishan `/photos/archive/asset-39.png` … `asset-80.png` (gaps). **35 unique files**, Krishan-profile only. Typical ~1024 on the long edge, PNG.

| Field | Value |
| --- | --- |
| Asset ID | BKS-H-ARCHIVE |
| Person / subject | Kisan Bhawan 26 Dec 1996; Farmers’ Forum; historical leadership; institutional interiors |
| Source | https://krishan-bir-chaudhary.vercel.app/gallery and `/heritage` |
| Original URL | https://krishan-bir-chaudhary.vercel.app/photos/archive/asset-{N}.png |
| Local path | `assets/discovered/krishan-profile/photos__archive__asset-*.png` |
| Status | **CANDIDATE — RAM SIR REVIEW** (historical library — **not** Brand System identity) |
| Recommended usage | Heritage storytelling only. Captions name **Executive Chairman, Bharat Krishak Samaj** (1996) — do not print as current title. |
| Notes | Full SHA list in `_qa/cross-index.json`. Do not assume Brand System suitability. |

**BKS-H-PRESS-001** — Dainik Bhaskar 2021 page scan, Krishan `/media/dainik-bhaskar-2021.jpg`, 1024×1536, 2,442,842 B, SHA `abd76c0ce7a8192e3481fa3b4cab93fca95b4006e01e83fdc075c3d781bb2608`. **CANDIDATE — RAM SIR REVIEW** (press, not identity).

Olivier Jager PNG: **DO NOT USE** as BKS leadership.

---

## I. Events

Shared WB + Plantation (same SHA):

| Asset ID | Subject | SHA-256 | Bytes | Dims | Status |
| --- | --- | --- | --- | --- | --- |
| BKS-I-001 | Appointment delegation | `80976ebc474cec9ed9a4251cf98d38326c14d0f86ca00cd2fe883c6322301702` | 140,223 | 1280×960 | **CANDIDATE — RAM SIR REVIEW** |
| BKS-I-002 | Meeting with BKS | `e99796f7b18c29e97bc2630ecc37a2776f4bc6b9c1045069550365da84d29043` | 193,010 | 1600×1200 | **CANDIDATE — RAM SIR REVIEW** |
| BKS-I-003 | Sapling presentation | `4b417a2b55cc1b1f7e97ac13049ddcd08dd86dcdd174c3ba3e039bed73815942` | 290,567 | 1600×1200 | **CANDIDATE — RAM SIR REVIEW** |
| BKS-I-004 | Appointment plaque | `af3b12fbdfb7ee02f1d0237d5b7ebd9570e280dfdb670a4cd90f8ebf2125ef24` | 2,685,076 | 1024×1536 | **CANDIDATE — RAM SIR REVIEW** |

Krishan `/photos/01-group.jpg` … `08-venue.jpg`, `03-mahacharya.jpg` (191,555 B, 768×1024, SHA `027b858111fe6ccac9f6ef4a8b500623806490635edff54f0bd898436327b32f`): person-site event set. **CANDIDATE — RAM SIR REVIEW**.

Krishan/Plantation shared event stills (Gadkari, lamp-lighting, Shikhar award/group/panel): **CANDIDATE — RAM SIR REVIEW**. Not auto-selected as Brand System chrome.

---

## J. Field / activity

| Asset ID | Subject | Sources | SHA-256 | Status |
| --- | --- | --- | --- | --- |
| BKS-J-001 | Mahacharya tractor plough | WB + Plantation | `f08eaecb0bc913b1961f206c0574a6639e727e9568b540e47674cdb780c059ad` | **CANDIDATE — RAM SIR REVIEW** |
| BKS-J-002 | Mahacharya tractor document/selfie | WB + Plantation | `efc1e695021c60d75d21e2d8baa78cb5ffc9442301c909f501ffae7b85774f32` | **CANDIDATE — RAM SIR REVIEW** |
| BKS-J-WB | 19 WB `presence/activities` photos (combine, solar, poultry, sesame, etc.) | WB only | see `_qa/cross-index.json` | **CANDIDATE — RAM SIR REVIEW** |
| BKS-J-CAMPUS | Plantation KY21C campus triptych / pavilion / village / evening | Plantation only | four unique SHA | **CANDIDATE — RAM SIR REVIEW** |
| BKS-J-KY | KarmYog / OmniDEL logos | Krishan / Plantation | see section C adjacent | **DO NOT USE** as BKS identity |

Campus files are joint-drive / KY21C vocational imagery. Provenance is the listed Plantation site; they are **not** BKS chrome.

---

## K. Chapter assets

WB appointment English letter:

| Field | Value |
| --- | --- |
| Asset ID | BKS-K-001 |
| Source | WB live |
| Local path | `assets/discovered/west-bengal-site/documents/appointment-letter-english.jpeg` |
| Dimensions | 634×864 |
| Format | JPEG · 95,426 bytes |
| SHA-256 | `489d1c383b286db749b64a8a0271086a73a33b59cc011f1f526069cb36142b76` |
| Status | **CANDIDATE — RAM SIR REVIEW** |
| Notes | GitHub bangla copy was **76,810 bytes** — **conflicting files**, do not auto-pick. |

Chapter identity on live sites uses A-002 (RGBA seal) except Plantation (A-001). Brand System continues A-001 + C-001.

---

## L. Press / document imagery

WB July 2026 mention scans (Aarthik Lipi, Ganamadhyam, Kolkata pages, DV, Prabhurashtra, Prabhat Khabar, Newsbell, Life of Calcutta, Voice of Kolkata, Dailyhunt) plus BN/EN/HI press-release JPEGs: **CANDIDATE — RAM SIR REVIEW** as press clippings, **not** identity.

YouTube `hqdefault.jpg` thumbs on WB `/digital-creators`: **DO NOT USE** as BKS identity (20 skipped in prior WB analysis).

---

## M. Missing assets

| Asset ID | Subject | Status |
| --- | --- | --- |
| BKS-M-001 | Subhasis Ghosh official portrait | **ASSET REQUIRED** |
| BKS-M-002 | Reena J. Sarkar official solo portrait | **ASSET REQUIRED** |
| BKS-M-003 | Official SVG / vector seal | **ASSET REQUIRED** |
| BKS-M-004 | Official monochrome / reversed seal | **ASSET REQUIRED** |
| BKS-M-005 | English / Bengali / Odia lettered lockups | **ASSET REQUIRED** |
| BKS-M-006 | Karnataka chapter visuals | **ASSET REQUIRED** |
| BKS-M-007 | Maharashtra chapter visuals | **ASSET REQUIRED** |
| BKS-M-008 | GitHub copy of A-001 1024 RGB | **ASSET REQUIRED** on GitHub (live match exists on Plantation) |
| BKS-M-009 | Accessible original of `BKS-Bengal/west-bengal-website` | **PENDING VERIFICATION** (inaccessible) |
| BKS-M-010 | Official Nibedita BKS office title (if any) | **ASSET REQUIRED** / wording — not a pixel |

---

## Promotion log (this pass)

| Action | Count |
| --- | --- |
| Promoted into Brand System | **0** |
| Already in Brand System and re-confirmed | A-001, A-003, A-004, C-001, D-001, E-001, F-002 |
| Staged under `assets/discovered/` | All other originals |

Do not modify campaign design, production BKS sites, Purulia, Vatika, Biophilic, Supabase, or OmniSocial from this register.
