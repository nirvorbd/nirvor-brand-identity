# 04 — NIRVOR Bengali (`bn-BD`) and English (`en`) Communication Standards

**Document Status:** Approved Standard (26 December 2026)  
**Platform Alignment:** `STR-020`, `STR-021`, `UX-001`, `nirvor-platform/docs/14_LOCALIZATION.md`

---

## 1. Language Priority & Bilingual Parity

- **Default Language:** Bangla (`bn-BD`) on all public pages, customer communications, and unauthenticated PWA screens.
- **Secondary Language:** English (`en`), switchable cleanly without clearing active form entries or losing navigation context.
- **Parity Requirement:** Every customer-facing label, status badge, validation error, and notification template must exist in both `bn-BD` and `en` with identical meaning. Never expose raw translation keys (e.g., `nirvor.booking.validation.*`).

---

## 2. Bangla Writing Standards

- **Register:** Polite, natural, everyday Daudkandi/standard Bangladeshi Bangla using **`আপনি`**. Avoid stiff bureaucratic Sanskritized phrasing (*সাধু ভাষা* or overly formal legalistic Bangla) as well as overly casual slang (*তুমি/তুই*).
- **English Loanwords:** Retain widely understood practical terms naturally where Bangla equivalents feel forced (e.g., `AC`, `Service Partner`, `Booking`, `WhatsApp`), matching the official tagline `আপনার বিশ্বস্ত Service Partner.`
- **Brand Name Spelling:** Always write `NIRVOR` in Latin capitals in headers/identifiers; in Bangla prose, `নির্ভর (NIRVOR)` may be used on first mention, keeping `NIRVOR` exact.

---

## 3. Typography, Numerals, Currency & Time Formatting

| Element | Standard | Notes |
|---|---|---|
| **Bangla Font** | `Noto Sans Bengali` (`SIL OFL 1.1`), `line-height >= 1.6` (`1.65` body) | Zero letter-spacing; verify *matra*/*kar* and conjuncts on 360px Android screens (`UX-001`) |
| **English Font** | `Inter` (`SIL OFL 1.1`), `tabular-nums` for data | Max `-0.02em` tracking on large display only |
| **HTML Language Tag** | Mark `<html lang="bn-BD">` or `<html lang="en">` and wrap mixed-script spans with `lang="en"` / `lang="bn-BD"` | Ensures screen readers & browser font fallback match script |
| **Currency** | `BDT` / `৳` with 2 decimal precision where itemized (e.g., `৳500.00` or `৳৫০০.০০` per locale formatter), decimal-safe strings only | Never use floating-point rounding; right-align in tables |
| **Timezone & Dates** | Always convert from UTC storage to **`Asia/Dhaka`** for display and operator input | Never expose raw UTC timestamps to customers or staff |
| **Identifiers & Serial Numbers** | Always preserve Latin/ASCII digits and exact user input (`NV-BKG-...`, `+8801...`, model/serial numbers) | Never convert phone numbers, booking codes, or serials into Bengali numerals |
