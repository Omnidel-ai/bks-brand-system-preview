# BKS Logo Asset Comparison

**Date:** 15 August 2026  
**Rule:** Do not replace the Brand System canonical seal. Compare SHA-256, dimensions, colour mode, alpha, and pixels.

Pixel scripts: `_qa/compare-seals.py`, `_qa/compare-seal-disc.py`, `_qa/compare-units.py`.  
JSON: `_qa/logo-pixel-compare.json`, `_qa/logo-disc-compare.json`, `_qa/unit-encoding-compare.json`.

---

## Files compared

| ID | File | Bytes | Dims | Mode | Alpha | SHA-256 | Where |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LOGO-CANON | `assets/logos/bks-logo.png` | 1,185,375 | 1024×1024 | **RGB** | no | `65efd92f4adf6621ffdd75e744913fcaa3cfe66026ea232269e437257a891c88` | Local Brand System **canonical** |
| LOGO-PLANT | `/logos/bks-logo.png` | 1,185,375 | 1024×1024 | RGB | no | **same as LOGO-CANON** | https://bks-ky21c-plantation-drive.vercel.app/logos/bks-logo.png |
| LOGO-RGBA | live `bks-logo.png` | 1,069,496 | 1024×1024 | **RGBA** | yes (corners 0,0,0,0) | `119b25fe27c91fbd0737a07ddffbcea7f83e287a4368479fc75a34838a34aeed` | WB, Odisha, Krishan (byte-identical) |
| UNIT-RGB | `assets/logos/bks-logo-unit.png` | 637,767 | 632×898 | **RGB** | no | `8f329a4d5b27e1a8eda98fad3c62b7692bbe3f747f7ca69a6ce2d2a3e8ea4573` | Local + GitHub WB + bangla |
| UNIT-RGBA | Krishan `/logos/bks-logo-unit.png` | 541,450 | 632×898 | **RGBA** | yes | `dcc36f8edde72654cf3eced45d4e4f0d20b6ce3ad2fcf0b5b7b4791b37af10b8` | https://krishan-bir-chaudhary.vercel.app/logos/bks-logo-unit.png |
| UNIT-MISNAMED | WB `/assets/bks-logo-unit.png` | 1,069,496 | 1024×1024 | RGBA | yes | **same as LOGO-RGBA** | Filename collision — **not** the 632×898 unit |
| ICON-SHIELD | `icon-512.png` / `apple-touch-icon.png` | 1,036,858 | 1024×1024 | RGB | no | `ccd52620972b356d43bc0effcbba397a03b93934788274dcfe769036dd6e3e30` | Krishan + Plantation |
| DER-96 | `assets/logos/bks-logo-96.png` | 20,523 | 96×96 | RGBA | yes | `cfc03eba9fc6e6eb78d8a4988ec55904f989febf6b5a09b637b0b5ca92988cad` | Local derived |
| DER-256 | `assets/logos/bks-logo-256.png` | 110,474 | 256×256 | RGBA | yes | `4819d6409cc334b9b579f451f5d45fd6b15175ca08773614248b40522941aa15` | Local derived |

GitHub: **no** 1024 `bks-logo.png` in searched BKS repos. Unit RGB is in `asitsarkar-crypto/bks-west-bengal-website` and `Rambadrinathan/bks-bangla`.

---

## 1. Canonical RGB 1024 vs live RGBA 1024

| Test | Result |
| --- | --- |
| Same file? | **No** |
| Same dimensions? | Yes — 1024×1024 |
| Same colour mode? | **No** — RGB vs RGBA |
| Same SHA-256? | **No** |
| Full-frame changed pixels | 1,047,237 / 1,048,576 = **99.87%** |
| **Inside circular disc only** | 790,917 / 791,004 = **99.989%** RGB mismatch |
| Inside-disc mean abs RGB | ~90 / 81 / 83 per channel |
| Live centre sample | RGBA (175, 191, 132, 255) |
| Local corner | RGB (253, 253, 253) opaque cream square |
| Live corners | transparent (0,0,0,0) |
| Outside disc, live alpha 0 | 225,816 px |
| Outside disc, live alpha 255 | 20,212 px |
| **Verdict** | **different artwork / different generation** — not encoding, not crop, not alpha-only |

Visual difference (both are circular BKS seals with भारतीय कृषक समाज / अन्नदाता / farmer + India map):

- **LOGO-CANON:** cream outer ring; dark **green** top Devanagari; **navy** अन्नदाता; **line-art** farmer (not a solid silhouette); opaque square background.  
- **LOGO-RGBA:** **forest-green outer ring**; **black** Devanagari throughout; **solid black silhouette** farmer; transparent outside the disc.

**Do not replace LOGO-CANON.** Status of LOGO-RGBA: **CANDIDATE — RAM SIR REVIEW**.

First live host of the canonical RGB file: **Plantation Drive** `/logos/bks-logo.png` (byte-identical). Still absent from GitHub.

---

## 2. West Bengal “unit” filename

https://bharatiyakrishaksamajbengal.org/assets/bks-logo.png  
and  
https://bharatiyakrishaksamajbengal.org/assets/bks-logo-unit.png  

are **the same file** (LOGO-RGBA). The live WB “unit” is **not** UNIT-RGB.

**Classification:** same file as LOGO-RGBA; **different artwork** from UNIT-RGB; **filename collision**.

Odisha `/assets/bks-logo.png` and Krishan `/logos/bks-logo.png` are the same LOGO-RGBA bytes.

---

## 3. Header unit 632×898 — RGB vs RGBA

| Test | UNIT-RGB (local/GitHub) | UNIT-RGBA (Krishan live) |
| --- | --- | --- |
| Dims | 632×898 | 632×898 |
| Mode | RGB | RGBA |
| Bytes | 637,767 | 541,450 |
| SHA-256 | different | different |
| Pixel compare after RGBA convert | **0 changed pixels, mean abs 0** | |

**Verdict:** **same artwork, different encoding** (RGB PNG vs RGBA PNG). Subject is a **letterhead / affiliation card**: Registration No. **S/60440/2007**, red Hindi “भारतीय कृषक समाज, नयीदिल्ली संलग्न”, circular seal, red org name at foot — **not** a tight crop of the 1024 disc alone.

Keep UNIT-RGB as the Brand System header export (GitHub-matched). UNIT-RGBA is a live re-encode. **Do not promote UNIT-RGBA over UNIT-RGB.**

---

## 4. icon-512 / apple-touch-icon

Wheat-stalk **shield** on cream square. **Not** the circular BKS seal. Shared by Krishan profile and Plantation Drive.

**Classification:** **different artwork**. **DO NOT USE** as BKS seal, favicon for Brand System, or campaign identity.

---

## 5. Derived 96 / 256

Local downscales of LOGO-CANON for favicon / OG. Not a second identity.

---

## 6. SVG / monochrome / language-lettered

**Not found** on WB, Odisha, Krishan, Plantation, GitHub, or local. **ASSET REQUIRED** — do not invent.

---

## 7. Adjacent marks (DO NOT USE as BKS chrome)

| File | SHA-16 | Why |
| --- | --- | --- |
| `karmyog-21c.png` | `aae899caf78c6f1c` | KarmYog |
| `karmyog-ken.png` | `f363efd6322b0949` | KarmYog |
| `omnidel-ai.png` | `3bb41f46633e5332` | OmniDEL |
| `og-default.png` | `7676e1c8441f989f` | Designed composite (title “President…”) — not the seal |

---

## Match matrix

| Pair | Relationship |
| --- | --- |
| LOGO-CANON ↔ LOGO-PLANT | **same file** |
| LOGO-CANON ↔ LOGO-RGBA | **different artwork / generation** |
| LOGO-RGBA ↔ WB unit filename | **same file** |
| UNIT-RGB ↔ UNIT-RGBA | **same artwork, different encoding** |
| UNIT-RGB ↔ WB “unit” | **different artwork** (letterhead card vs 1024 RGBA seal) |
| ICON-SHIELD ↔ any BKS seal | **different artwork** |
| GitHub unit ↔ UNIT-RGB | **same file** (prior audit) |

**Canonical Brand System seal remains LOGO-CANON. Nothing in this pass overwrites it.**
