# 10 — NIRVOR Brand Identity Implementation Checklist

**Document Status:** Active Verification Gate (26 December 2026)  
**Target Consumers:** `nirvor-platform` (`packages/design-tokens`, Public Website, Customer PWA, Technician PWA, Filament ERP) & External Brand Collateral

---

## 1. Visual & Token Synchronization Checklist

- [ ] `@nirvor/design-tokens` exports canonical `--nv-*` tokens (`#235451`, `#EC5D3D`, `#FDFBEF`, `#1D3837`, `#466461`, `#BECFC4`, `#E7EEE5`, `#902F28`, `#704000`, `#C74022`) and preserves backward-compatible CSS aliases.
- [ ] Self-hosted `Noto Sans Bengali` (`bn-BD`) and `Inter` (`en`) fonts + SIL OFL 1.1 license notices are bundled in web/PWA builds (no runtime external CDN dependency).
- [ ] Bangla body text maintains `line-height >= 1.6` (`1.65` standard) with zero negative tracking and no clipping on `360px`–`412px` mobile screens.
- [ ] White small text is never placed directly on `#EC5D3D`; small orange text uses `#C74022` (`>= 4.8:1` on light backgrounds).
- [ ] Interactive input borders use `#466461` (`>= 3:1` UI component contrast) rather than faint `#BECFC4`.
- [ ] Focus rings (`3px`, `#235451` on light / `#FDFBEF` on green) and `>= 44px` (`48px` primary mobile) touch targets are verified.

## 2. Logo, Icon & Asset Checklist

- [ ] Official SVG/PNG marks (`NIRVOR_20`/`22` headers, `NIRVOR_17` app icon/avatar, `NIRVOR_23` square host-masked icon, `favicon.ico`) replace temporary text-plus-dot placeholders where appropriate.
- [ ] Logos preserve `H ÷ 4` (horizontal) or `S ÷ 8` (tile) clear space and `>= 96px` horizontal / `>= 32px` monogram widths.
- [ ] Multiple SVGs on the same page use `<img src="...">` or style-isolated wrappers to prevent `.cls-1` fill collisions.
- [ ] Approved `03_Icons/` and `04_Graphics/` assets use accessible alt/ARIA handling (`aria-hidden="true"` when decorative alongside text) and never imply active service availability by icon alone.
- [ ] `08_Concepts/AI_Concept_Quotation_discussion.png` is excluded from all production/customer-facing surfaces.

## 3. Content, Localization & Truthfulness Checklist

- [ ] `NIRVOR`, `আপনার বিশ্বস্ত Service Partner.`, and `HOME & COMMERCIAL SERVICES` appear accurately.
- [ ] Public surfaces default to `bn-BD` (`Asia/Dhaka`, BDT `৳`) with stateful switching to `en` without clearing form inputs.
- [ ] No unverified prices, operating hours, warranty terms, 24/7 claims, or inactive service areas are published.
- [ ] Request submission copy distinguishes `Received / Pending` from `Confirmed`, `Inspection Only` from `Repair Completed`, and `Pending ERP Verification` from `Paid`.
- [ ] Physical Android Bangla rendering verification (`UX-001`) is tracked as required before Gate D / production launch.
