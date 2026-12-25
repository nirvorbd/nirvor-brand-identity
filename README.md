# NIRVOR — Brand Identity (`Phase 02 · v1.0 + Approved Brand System Docs`)

**Release:** Phase 02 / Core Visual Identity / v1.0 + Complete Brand Governance Docs
**Date:** 26 December 2026
**Status:** Founder-delegated Phase 02 review & brand documentation completed (`2026-12-26`); physical print & native-device acceptance remain separate gates
**Official Tagline & Descriptor:** আপনার বিশ্বস্ত Service Partner. · HOME & COMMERCIAL SERVICES

> Start with [`docs/00_BRAND_SYSTEM_DECISIONS_AND_APPROVALS.md`](docs/00_BRAND_SYSTEM_DECISIONS_AND_APPROVALS.md) and [`00_Guidelines/NIRVOR_Phase_02_Core_Visual_Identity_v1.0.pdf`](00_Guidelines/NIRVOR_Phase_02_Core_Visual_Identity_v1.0.pdf). The editable `.docx` version contains editable text and tables with fixed visual proofs; install the bundled `Inter` and `Noto Sans Bengali` fonts from [`05_Design_system/fonts/`](05_Design_system/fonts/) if they are missing on your system.
> The original release notes in [`README.txt`](README.txt) and all 102 checksummed kit assets remain unmodified and match [`07_Reference/Asset_register.csv`](07_Reference/Asset_register.csv).

---

## Repository Structure

| Path | Purpose | Status |
| --- | --- | --- |
| [`docs/`](docs/) | Complete Brand Strategy, Voice & Tone, Messaging, `bn-BD`/`en` Standards, Social, Marketing, Photography, Applications, Governance & Implementation Checklist | Approved (`2026-12-26`) |
| [`00_Guidelines/`](00_Guidelines/) | Core visual identity guidelines & component reference (`.pdf`, `.docx`) | Reviewed & dispositioned in `docs/00` |
| [`01_Logos/`](01_Logos/) | Approved Phase 01 marks (`SVG/`, `PDF_RGB/`, `PNG/`) with Phase 02 approved fill-only colours | Approved roles & fill-only copies |
| [`02_Digital/`](02_Digital/) | Digital identifiers (`NIRVOR_Rounded_*.png`, `NIRVOR_Square_*.png`, `favicon.ico`) | Approved for Web/PWA (use Square for host-masked icons) |
| [`03_Icons/`](03_Icons/) | 16 editable `24×24` line icons (`1.75`-unit stroke, transparent background) | Approved (`2026-12-26`) |
| [`04_Graphics/`](04_Graphics/) | 4 supporting layout accents (`field-pattern.svg`, `photo-frame.svg`, `section-marker.svg`, `step-rail.svg`) | Approved (`2026-12-26`) |
| [`05_Design_system/`](05_Design_system/) | Bilingual (`bn-BD` / `en`) local HTML/CSS/JS specimen, `tokens.json`, `tokens.css`, `components.css`, and OFL 1.1 fonts | Approved visual baseline (reconciled with `--nv-orange-text: #C74022`) |
| [`06_Proofs/`](06_Proofs/) | Print size proof (`Print_size_test_A4.pdf`), `Raster_size_study.pdf`, `Component_reference.pdf`, `Pixel_tests.csv`, and `1x_samples/` | Test & verification only |
| [`07_Reference/`](07_Reference/) | `Asset_register.csv` (SHA-256 & byte audit), `Contrast.csv` (sRGB WCAG calculations), `Source_comparison.json` | Audit & reference |
| [`08_Concepts/`](08_Concepts/) | AI-generated art-direction concept (`AI_Concept_Quotation_discussion.png`) | Internal AI concept only |
| [`README.txt`](README.txt) | Original Phase 02 v1.0 release README | Preserved verbatim |

---

## Approved Marks (`01_Logos/` & `02_Digital/`)

All nine production logo variants preserve the original Phase 01 drawing contours and differ only in their approved fill values (verified in [`07_Reference/Source_comparison.json`](07_Reference/Source_comparison.json)):

- **Horizontal primary identity (`20`–`22`, viewBox `851.4 × 294.52`, PNG width `2400 px`):**
  - `20`: Green (`#235451`) — default on off-white
  - `21`: Orange (`#EC5D3D`) — spacious accent application on off-white
  - `22`: Off-white (`#FDFBEF`) — reverse on green
- **Rounded digital marks (`17`–`19`, viewBox `1080 × 1080`, PNG `1080 × 1080`):**
  - `17`: Off-white on Green (default avatar / digital mark; exported in `02_Digital/` at `16`, `32`, `48`, `180`, `192`, `512`, and `1024 px`, plus multi-size `favicon.ico` with `16`, `32`, and `48 px` entries)
  - `18`: Off-white on Orange
  - `19`: Orange on Off-white
- **Square marks (`23`–`25`, viewBox `1080 × 1080`, PNG `1080 × 1080`):**
  - `23`: Off-white on Green (standard square mark; also exported in `02_Digital/` at `512` and `1080 px`)
  - `24`: Off-white on Orange
  - `25`: Orange on Off-white

> **Production note:** Vector PDFs in `01_Logos/PDF_RGB/` use artwork bounds with no bleed, crop marks, or output intent. Scale in the layout application and obtain a physical production proof for the specific substrate and ICC colour profile. No app store acceptance or native-device testing is implied for `02_Digital/`.

---

## Design Tokens & Bilingual Specimen (`05_Design_system/`)

Core tokens defined in [`05_Design_system/tokens.json`](05_Design_system/tokens.json) and [`05_Design_system/tokens.css`](05_Design_system/tokens.css):

- **Brand Palette:** Paper / Off-white `#FDFBEF` (55–65%), Green `#235451` (25–35%), Orange `#EC5D3D` (5–15%)
- **Supporting Tokens:** Ink `#1D3837`, Muted `#466461`, Line `#BECFC4`, Mist `#E7EEE5`, Error `#902F28`, Pending `#704000`
- **Typography:** `Inter` (`en`) and `Noto Sans Bengali` (`bn-BD`), weights `400` and `700` (local TTFs with OFL 1.1 licence files in `05_Design_system/fonts/`)
- **Spacing & Radii:** 4 px base unit (`4, 8, 12, 16, 24, 32, 48, 64 px`), radii `8 px` (controls), `12 px` (panels), `999 px` (status pills)

To view the local bilingual component specimen, keep the entire repository folder intact (adjacent asset folders are referenced relatively) and open `05_Design_system/index.html` directly in a browser — no build tooling is required, and no form entry is transmitted or saved.

---

## Proofs & Reference Data (`06_Proofs/` & `07_Reference/`)

- `06_Proofs/Print_size_test_A4.pdf` — print at **100% scale only** (verify the 100 mm control bar before evaluating sample sizes).
- `06_Proofs/Pixel_tests.csv` & `06_Proofs/1x_samples/` — connected foreground region counts (8-neighbour connectivity at 25%, 50%, and 75% coverage thresholds) for one rasterizer at 1×.
- `07_Reference/Contrast.csv` — sRGB contrast calculations across palette pairs (rounded for display; threshold decisions use unrounded values).
- `07_Reference/Asset_register.csv` — path, usage, state, source, format, byte size, and SHA-256 hash for every kit file (excludes itself).

---

## Release Limits & Usage Restrictions

- Phase 02 proposals (clear space, size limits, supporting colours, typography scale, layout, `03_Icons`, `04_Graphics`, photography direction, and `05_Design_system`) require **founder review** before Phase 03.
- All service and interface examples are illustrative; **no service has been activated**.
- No original mark was redrawn, and no black-only master, standalone bare symbol, or alternate composite was commissioned in this release.
- `08_Concepts/AI_Concept_Quotation_discussion.png` is an AI-generated visual reference with fictional people and setting; **never** present it as documentary evidence, a customer testimonial, or actual staff.
