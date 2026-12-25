# NIRVOR — Brand System Decisions, Asset Review & Approvals

**Document Status:** Approved under Founder Delegation (26 December 2026)  
**Repository:** `nirvor-brand-identity`  
**Phase Reference:** Phase 01 (Brand Strategy & Creative Direction v1.0) & Phase 02 (Core Visual Identity Kit v1.0)  
**Platform Alignment Reference:** `nirvor-platform` (`UX-001`, `UX-002`, `STR-001`–`STR-023`)

---

## 1. Established Brand Constants (Immutable Without Founder Decision)

| Element | Approved Value | Source |
|---|---|---|
| Brand Name | `NIRVOR` | `STR-001` |
| Official Tagline | `আপনার বিশ্বস্ত Service Partner.` | `STR-002` |
| Official Descriptor | `HOME & COMMERCIAL SERVICES` | `STR-003` |
| Primary Market | Daudkandi Pourashava, Cumilla, Bangladesh | `STR-004`, `MVP-002` |
| Delivery Model | Managed services with in-house technicians (never an open marketplace/directory) | `STR-005`, `STR-008` |
| Primary / Secondary Locale | `bn-BD` (default), `en` (secondary) | `STR-020` |
| Brand Palette | Green `#235451`, Orange `#EC5D3D`, Off-white `#FDFBEF` | `STR-023` |
| Internal Creative Direction | `"Show the next step"` (guides layout/copy; never replaces official tagline) | Phase 01/02 |

---

## 2. Phase 02 Core Visual Identity Review & Approvals (`2026-12-26`)

Under the Founder Delegation & Execution Directive (26 December 2026), the Phase 02 Core Visual Identity Kit (`00_Guidelines/NIRVOR_Phase_02_Core_Visual_Identity_v1.0.pdf`) and its supporting assets have been reviewed and formally dispositioned:

### 2.1 Approved Logo System (`01_Logos/` — 27 Files)

- **Status:** **Approved & Preserved Unchanged** (all 27 SHA-256 checksums verified against `07_Reference/Asset_register.csv`).
- **Horizontal Primary Identity (`NIRVOR_20`–`22`):** `20` Green on off-white (default light surfaces), `21` Orange on off-white (spacious accent only), `22` Off-white on green (dark green headers). Minimum recommended digital width: `96 CSS px` (`128–160 px` preferred in headers).
- **Rounded Digital Marks (`NIRVOR_17`–`19`):** `17` Off-white on Green (default digital avatar/mark), `18` Off-white on Orange, `19` Orange on Off-white. Minimum UI size: `32 px` (`48 px+` for profile previews; `16 px` favicon exception paired with descriptive title).
- **Square Marks (`NIRVOR_23`–`25`):** `23` Off-white on Green (standard square mark / host-masked app icons), `24` Off-white on Orange, `25` Orange on Off-white.
- **Restrictions Maintained:** No unauthorized standalone bare monogram, no black-only master, and no redraws or CSS-text logo replacements.
- **SVG Implementation Rule:** Because `01_Logos/SVG/` exports share `.cls-1` / `.cls-2` class names, render logos via linked `<img>` tags or isolate inline SVG styles per asset.

### 2.2 Approved Color System & Accessible Orange Reconciliation

- **Core Brand Palette (`60 / 30 / 10` heuristic guidance):**
  - Off-white / Paper (`--nv-paper`): `#FDFBEF` (55–65% canvas/backgrounds)
  - Green (`--nv-green`): `#235451` (25–35% primary actions, headers, trust anchors)
  - Orange (`--nv-orange`): `#EC5D3D` (5–15% markers, highlights, large accents ≥18pt regular or ≥14pt bold)
- **Approved Phase 02 Supporting & Semantic Tokens:**
  - Ink (`--nv-ink`): `#1D3837` (contrast `12.09:1` on `#FDFBEF`; also primary hover state on `#235451`)
  - Muted (`--nv-muted`): `#466461` (`6.21:1` on `#FDFBEF`; secondary copy & input outlines)
  - Line (`--nv-line`): `#BECFC4` (decorative hairlines/table dividers only — too faint for input borders)
  - Mist (`--nv-mist`): `#E7EEE5` (subtle grouping surfaces & warm-green tinted panels)
  - Surface (`--nv-surface`): `#FFFFFF` (cards, form inputs, elevated work areas)
  - Error (`--nv-error`): `#902F28` (`7.71:1` on `#FDFBEF`; paired with light bg `#FCE8E6` for alert pills)
  - Pending / Warning (`--nv-pending`): `#704000` (`8.35:1` on `#FDFBEF`; paired with light bg `#FEF3C7`)
  - Success (`--nv-success`): `#235451` (or `#1E6B4B` on `#E7EEE5` / `#E8F5EE`)
  - Info (`--nv-info`): `#1D4ED8` (paired with `#EFF6FF` for active non-terminal workflow progress)
- **Accessible Orange Text Retention (`--nv-orange-text`):**
  - `#EC5D3D` yields `3.26:1` on `#FDFBEF` and `3.39:1` on `#FFFFFF`, which fails WCAG 2.2 AA (`4.5:1`) for small body copy and small labels.
  - Therefore, `--nv-orange-text: #C74022` (`4.83:1` on `#FDFBEF`, `5.02:1` on `#FFFFFF`) is **retained** strictly for small text badges/links requiring an accessible orange text tone, while `#EC5D3D` remains untouched for brand marks, markers, progress indicators, and large display accents. Never place white small text on `#EC5D3D`.

### 2.3 Approved Typography System (`UX-001`)

- **Bangla (`bn-BD` default):** `Noto Sans Bengali` (`SIL OFL 1.1`), fallback `'Noto Sans Bengali', 'Vrinda', 'SolaimanLipi', sans-serif`, tracking `0`, body `line-height >= 1.6` (`17px / 28px` = `1.65` in `tokens.json`).
- **English & Tabular Numerals (`en` secondary):** `Inter` (`SIL OFL 1.1`), fallback `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`, `tabular-nums` for BDT (`৳`), dates, IDs, and phone numbers; body `16px / 24px` (`1.5`).
- **Weights:** `400` (regular prose/captions) and `700` (headings/labels/CTAs) are the canonical brand weights. Web/ERP packages (`@fontsource`) may retain `500`/`600` for Tailwind/Filament compatibility.
- **Spacing & Radii:** `4px` base grid (`4, 8, 12, 16, 24, 32, 48, 64 px`), control radius `8px`, panel radius `12px`, status pill `999px`, touch targets `>= 44px` (`48px` primary mobile controls).

### 2.4 Proposed Assets Review (`02_Digital/`, `03_Icons/`, `04_Graphics/`)

| Asset Group | Inspection Result | Disposition | Usage Conditions |
|---|---|---|---|
| `03_Icons/` (`16` SVGs) | Verified all 16 files: consistent `24×24` viewBox, `1.75` stroke, rounded caps/joins, `#235451` stroke, transparent background, legible shapes | **APPROVED** | Use `#235451` / `currentColor` on light surfaces (`#FDFBEF`, `#FFFFFF`, `#E7EEE5`); reverse to `#FDFBEF` on `#235451`; never imply active service availability by icon alone |
| `04_Graphics/` (`4` SVGs) | Verified `field-pattern.svg` (`480×160`, 11% opacity diagonal aligned with Asset 20 slope), `photo-frame.svg` (`600×400`), `section-marker.svg` (`240×16`), `step-rail.svg` (`480×32`) | **APPROVED** | Keep `field-pattern.svg` out of small text, logo clear space, and dense tables; `step-rail.svg` must always accompany written step labels (never decorative-only status) |
| `02_Digital/` (`10` files) | Verified exact pixel sizes (`16`–`1024 px` Rounded `Asset 17`, `512`/`1080 px` Square `Asset 23`, multi-frame `favicon.ico`) | **APPROVED FOR WEB/PWA** | Use `NIRVOR_Square_*` where host OS/platform applies its own mask (Android adaptive icon, social avatars); use `NIRVOR_Rounded_*` where no host mask is applied. Native store approval requires physical device/store checks (Phase 14) |
| `08_Concepts/AI_Concept_Quotation_discussion.png` | AI-generated concept reference | **INTERNAL CONCEPT ONLY** | Never publish as real NIRVOR job evidence, staff portrait, or customer testimonial |

### 2.5 Preserved Checksums & Original Files

All 102 files tracked in `07_Reference/Asset_register.csv` remain unmodified (`OK=102, MISSING=0, MISMATCH=0` verified `2026-12-26`). `README.txt` is preserved verbatim.
