# 08 — NIRVOR Brand Application Guidelines

**Document Status:** Approved Standard (26 December 2026)  
**Scope:** Public Website, Customer PWA, Technician PWA, Filament ERP, Notifications, Invoices/Quotations, Corporate Collateral

---

## 1. Cross-Surface Visual Consistency

All NIRVOR interfaces and documents share one visual foundation (`#FDFBEF` paper, `#235451` green, `#EC5D3D` orange accent, `#1D3837` ink, `Noto Sans Bengali` + `Inter`) while adapting density to the user's task:

| Surface | Primary Canvas | Logo Asset | Functional Focus |
|---|---|---|---|
| **Public Website** | `#FDFBEF` | `NIRVOR_20` (light) / `NIRVOR_22` (green header) | Service discovery, Daudkandi coverage clarity, daytime hours, enquiry intake |
| **Customer PWA** | `#FDFBEF` canvas + `#FFFFFF` cards | `NIRVOR_22` (header) + `NIRVOR_17` (app icon) | Calm, high-trust booking tracking, quotation review (`৳`), service history, `>= 48px` primary CTAs |
| **Technician PWA** | `#FFFFFF` work surface + `#FDFBEF` accents | `NIRVOR_22` (header) + `NIRVOR_17` | High-contrast mobile field screen, `>= 48px` touch targets, explicit Online/Offline & Local Draft badges |
| **Filament ERP** | Clean admin theme (`#235451` primary, `#1D3837` ink, `#902F28` danger, `#704000` warning) | `NIRVOR_20` / `NIRVOR_22` + `favicon.ico` | Dense desktop tables, right-aligned BDT amounts, split inspection-to-quotation review |
| **Notifications & Docs** | Off-white / clean PDF | `NIRVOR_20` (vector PDF/SVG) | Stable reference IDs (`Booking`, `Quote`, `Job`, `Invoice`), `Asia/Dhaka` timestamps, honest status labels |

---

## 2. Component & Layout Rules ("One Decision Per Panel")

- **Grid & Spacing:** `4px` base unit (`4, 8, 12, 16, 24, 32, 48, 64 px`); `4` columns (`<768px`, `16px` margin/gap), `8` columns (`768–1199px`, `20px` gap), `12` columns (`>=1200px`, `24px` gap, `1200px` max width).
- **Controls & Focus:** `8px` radius on buttons/inputs, `12px` on cards/panels, `999px` pill only for short status tags. Flat `1px` borders (`#466461` for interactive inputs; `#BECFC4` for decorative dividers only). Always show `3px` focus ring (`#235451` on light, `#FDFBEF` on green) with `3px` offset.
- **Buttons:** One Green (`#235451` fill, `#FDFBEF` text, hover `#1D3837`) primary action per decision panel; secondary uses `#FDFBEF` fill + `1px solid #235451` outline; destructive uses `#902F28` paired with confirmation modal.
- **Status Truthfulness:** Colour alone never conveys state — pair every status pill with an icon/symbol and explicit Bangla/English label keeping Booking, Job (`inspection_only_completed` separate from repair), Quotation, Invoice, and Payment (`pending_verification` vs `recorded`) strictly distinct.
- **Physical Print & Collateral:** Vector PDFs in `01_Logos/PDF_RGB/` contain artwork bounds only; obtain physical vendor color proofs (ICC/substrate conversion) and test `Print_size_test_A4.pdf` at `100%` scale before printing uniforms, IDs, stationery, or signage.
