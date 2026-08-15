# BKS — Ram Sir asset review

**Date:** 15 August 2026  
**Purpose:** Grouped decisions only. Files stay staged until you approve.  
**Not done:** campaign redesign, Brand System restyle, deploy, production site edits.

Staged originals: `assets/discovered/`  
Canonical (unchanged): `assets/logos/`, `assets/leadership/`

**v1.3.1:** the Brand System now *shows* a short candidate set from `assets/provisional/`, labelled **PROVISIONAL — PENDING RAM SIR REVIEW**. The eight grouped decisions below remain **open**. Showing a file is not an approval.

---

## 1. Already verified (in Brand System — no action)

| Person / mark | File | Why it stays |
| --- | --- | --- |
| Circular seal | `assets/logos/bks-logo.png` 1024×1024 RGB | Canonical. Also byte-identical on Plantation Drive. |
| Header unit | `assets/logos/bks-logo-unit.png` 632×898 RGB | GitHub WB + bangla. Krishan hosts an RGBA re-encode of the **same pixels**. |
| Krishan Bir Chaudhary | `assets/leadership/krishan-bir-chaudhary.jpg` 400×400 | Live WB + live Odisha + local. Same SHA. |
| Mahacharya Sourabh J. Sarkar | `assets/leadership/mahacharya-sourabh-j-sarkar.jpg` 520×520 | Live WB + Plantation official portrait + local. Same SHA. |
| Joint Krishan + Nibedita | `assets/photography/krishan-nibedita-odisha.jpg` 1600×900 | Archive only. Live again on Odisha (`hero-chaudhary-nibedita.jpg`). |

---

## 2. New assets discovered (staged — not promoted)

- **Odisha:** dedicated Nibedita portrait 800×1000; letter-handover 2048×1152 + mobile crop; story group; Jagannath setting; Odisha Talks still.  
- **West Bengal:** 19 field/activity photos; 3 Paschim Medinipur member 640×640 portraits; press scans; appointment `-04.jpeg`; plaque.  
- **Krishan profile:** Gallery/Heritage archive (~35 historical PNGs); event speaking portrait; Dainik Bhaskar 2021 scan; group/session set.  
- **Plantation Drive:** KY21C campus activity set (not BKS chrome); shares appointment + field files with WB; shares event/field set with Krishan.  
- **Logos:** live RGBA 1024 seal on WB / Odisha / Krishan (**different generation** from canonical).

---

## 3. Best candidate portraits (do not auto-pick)

### Krishan Bir Chaudhary / Choudhary / Chowdhury

| Candidate | Why it is in the shortlist | Why it is not auto-chosen |
| --- | --- | --- |
| **A. 400×400** (in use) | Official chapter JPEG on WB + Odisha. Provenance strongest for current cards. | Low resolution. |
| **B. 1284×1284** GitHub bangla | Same filename, larger file. | **Different bytes.** Not on the four live sites this pass. |
| **C. Event speaking PNG** (Krishan + Plantation `/photos/events/portrait-speaking.png`) | Higher-detail event frame; badge spelling **CHAUDHARY**. | Person/campaign site; not the chapter headshot; crop is environmental. |

**Ask:** Keep A on cards? Or approve B or C as a second official portrait (event vs card)?

### Mahacharya Sourabh J. Sarkar

Keep **520×520** for cards. Field/tractor/ox and `speaking-mic.jpg` are documentary, not a second headshot.

### Smt. Nibedita Nayak Baliarsingh

| Candidate | Note |
| --- | --- |
| **800×1000 portrait** Odisha `/assets/nibedita-portrait.jpg` | Best dedicated original. Identity labelled on the Odisha chapter site. **No BKS office title** on that site. |
| 1600×900 joint photo | Already in archive. Not a headshot. |
| Person-layer GitHub portraits | Not this pass’s live originals. Still `CONF-TITLE-001`. |

**Ask:** May the 800×1000 become the Odisha leadership card photo with “featured leadership” (no invented title)?

### Smt. Reena J. Sarkar

Only in **group** appointment photos (WB + Plantation). **Ask:** need a solo official portrait?

### Subhasis Ghosh

**No photograph** on any known source. **Ask:** supply file.

---

## 4. Logo / seal conflict (one decision)

Two **different 1024 circular seals** are in production:

1. **Canonical RGB** (Brand System + Plantation Drive) — cream ring, green/navy lettering, line-art farmer, opaque square.  
2. **Live RGBA** (West Bengal + Odisha + Krishan) — green outer ring, black lettering, silhouette farmer, transparent outside disc.

Inside the disc, **99.99%** of RGB pixels differ. This is **not** transparency.

West Bengal also serves file 2 under the name `bks-logo-unit.png` (wrong filename).

**Ask:** Which generation is the national master? Keep 1 until you say otherwise.

Header **letterhead unit** (632×898, registration S/60440/2007): RGB local = Krishan RGBA **pixel-identical**. Keep RGB.

Wheat **shield** `icon-512.png`: **not** the BKS seal. Do not use.

---

## 5. Chapter assets (grouped)

| Group | Decision |
| --- | --- |
| WB appointment set (letter, plaque, delegation, Reena group, sapling) | Chapter evidence of 30 June 2026. Not identity. English letter JPEG still conflicts with bangla size (95,426 vs 76,810). |
| Odisha letter-handover + story group | Official Odisha chapter. Unnamed additional people. |
| WB Paschim Medinipur 640×640 (Patra, Dey, Bera) | Faces exist; **no published designations**. |
| Jayanta / Arjun files on WB | Not in `leadership.json`. |

---

## 6. Historical assets (grouped — not Brand System identity)

Krishan `/gallery` + `/heritage` archive PNGs (`photos/archive/asset-39` … `asset-80`, gaps at 77–78): Kisan Bhawan 1996, Farmers’ Forum, dais with Deve Gowda / Jakhar, older organisational photographs.

Plantation `/heritage` repeats the same storytelling; many **event** stills are shared with Krishan (same SHA).

**Ask:** Heritage-only library, or any frame for Brand System “historical BKS”? Default: **heritage only**, no campaign use.

---

## 7. Missing assets

- Subhasis Ghosh official portrait  
- Reena J. Sarkar official solo portrait  
- Official SVG / mono / reversed / language-lettered seals  
- Karnataka / Maharashtra chapter visuals  
- GitHub copy of the 1024 canonical RGB (still missing on GitHub; live only on Plantation)  
- Production repo `BKS-Bengal/west-bengal-website` (inaccessible)

---

## 8. Decisions required (8, not 50 files)

1. **Seal generation:** keep canonical RGB, switch to live RGBA, or treat them as “opaque vs transparent exports” of a future master you will supply? (Pixel math says they are **not** the same drawing.)  
2. **Krishan card photo:** keep 400×400, or approve bangla 1284, or approve speaking PNG as event-only.  
3. **Nibedita 800×1000:** allow on Odisha / Brand System leadership strip with no office title?  
4. **Titles/spelling:** President vs National President; Chaudhary / Choudhary / Chowdhury — see `BKS-LEADERSHIP-TITLE-CONFLICTS.md`.  
5. **Reena:** solo portrait required, or group-only forever?  
6. **Subhasis:** supply photograph.  
7. **Historical archive:** Brand System heritage section later, or never?  
8. **WB member portraits + appointment documentary:** chapter gallery only, or Brand System at all?

**Do not promote anything from this list until those eight are closed.**

---

## 9. Local folder `e:\omnidel works\bks files` (15 Aug 2026)

First-party CVs and the same photo dump. Full write-up: `BKS-LOCAL-BKS-FILES-SOURCE.md`.

| Item | Finding | Ask |
| --- | --- | --- |
| Krishan CV | Prints **President**, spelling **Chaudhary**. Tiny resume headshot is not the 400×400 chapter file. | Same as decision 4. Do not swap the card photo for the CV embed. |
| Nibedita CV | Prints **State President, Odisha — Bharatiya Krushak Samaj (Women Wing)**. Live Odisha site still refuses an invented title. | Same as decision 3. Resume ≠ permission to print on BKS. |
| Patra / Dey biodata (2018) | FPC field staff, Garhbeta-I. **No BKS title.** Filename **Buddhabeb** vs document **Buddhadeb**. | Keep as associated members only. |
| `PR375_…Voice_QA.pdf` | OmniDEL composer QA. | Ignore for Brand System. |
| WhatsApp 10 Aug set | Uncaptioned dumps. | **Do not use** as canonical. |
| Sunrise / NMEO sesame stills | Government or corporate banners, not BKS lockups. | Do not treat as BKS identity. |
