# DigitalsNova 2.0 Design System

## 1. Brand Identity & Surface Palette
- **Primary Indigo Accent**: `#4F46E5` (hover `#4338CA`, soft tint `#EEF2FF`)
- **Brand Navy Dark Surface**: `#0F172A` (elevated dark `#1E293B`, dark border `#334155`)
- **Clean Light Canvas**: `#FFFFFF` / `#F8FAFC` / `#F3F5F9`
- **Text Hierarchy (WCAG AA+ >= 4.5:1)**:
  - Light Surface Headings: `#0F172A`
  - Light Surface Body / Secondary: `#334155` / `#475569`
  - Light Surface Muted Caption: `#64748B`
  - Dark Surface Headings: `#FFFFFF`
  - Dark Surface Body / Secondary: `#E2E8F0` / `#CBD5E1`
- **Semantic Status Colors**:
  - Success: `#16A34A` / `#15803D` on `#DCFCE7`
  - Warning / Partial: `#B45309` on `#FEF3C7`
  - Error / Critical: `#DC2626` on `#FEE2E2`

## 2. Typography
- **Display & Headings**: `Plus Jakarta Sans` / `Poppins`, `font-weight: 700–900`, tight tracking (`-0.02em`), line-height `1.12–1.25`.
- **Body Copy**: `Plus Jakarta Sans` / `Inter`, base `15px–16px`, line-height `1.65–1.7`, readable column max-width `68ch–75ch`.
- **Numeric KPI / Price Display**: `font-variant-numeric: tabular-nums`.

## 3. Navigation & Layout Grid
- **Max Container Width**: `1200px` (`1140px` editorial prose), `24px` horizontal gutter (`16px` on `<= 640px`).
- **Top Navigation**: Single-row sticky header (`<= 6` top-level slots) — zero wrapping across `1024px`, `1280px`, `1440px`, `1920px`. Mobile drawer triggers cleanly at `<= 992px`.
- **Floating NOVA Widget Clearance**: Desktop `right: 24px; bottom: 24px` (`87px x 94px`); Mobile `<= 640px` compact `right: 12px; bottom: 12px` (`58px x 63px`) so hero CTAs and footer links stay clear.

## 4. Separation of Brand Modes
- **Agency & Pillars** (`/`, `/services/*`, `/case-studies/`, `/about/`, `/contact/`, `/blog/*`): Editorial authority layout with clear service deliverables, verified E-E-A-T attribution, and strategy CTA.
- **Commercial SaaS Products** (`/nova-ai/`, `/tools/rankpulse-ai/`, `/products/*`): Product UI framing with honest trial/beta labeling, explicit feature vs limitation tables, and direct workspace launch links.
