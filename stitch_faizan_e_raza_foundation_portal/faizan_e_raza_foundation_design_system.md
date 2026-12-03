---
name: "Faizan-e-Raza Serenity"
description: "Calm, editorial sage-green and warm-ivory design system for the Faizan-e-Raza Foundation Islamic educational, literary, welfare, and audio platform."
---

## Overview

Faizan-e-Raza Serenity pairs a calm sage-green and deep-emerald palette with warm ivory and crisp white surfaces, inspired by refined modern Islamic mobile apps. It balances reverent editorial typography across English, Arabic, Urdu (Nastaliq RTL), and Hindi (Devanagari) with uncluttered, generous spacing and restrained antique gold accents reserved strictly for awards, certificates, and sacred details.

## Colors

The palette anchors on **Sage Green** (`#648B68`) and **Deep Emerald** (`#14513D`) for authority, trust, and high-contrast interactive actions, resting on **Warm Ivory** (`#FAFAF6`) and **Soft Green** (`#EFF5EF`) backgrounds with **White** (`#FFFFFF`) elevated surfaces. **Muted Antique Gold** (`#C6A568`) is used sparingly for certificates, position badges, and subtle Islamic geometric accents.

```yaml
colors:
  sage-green: "#648B68"
  deep-emerald: "#14513D"
  secondary-green: "#8EAE91"
  soft-green: "#EFF5EF"
  warm-ivory: "#FAFAF6"
  white-surface: "#FFFFFF"
  antique-gold: "#C6A568"
  antique-gold-soft: "#FFEFD7"
  primary-text: "#26352D"
  secondary-text: "#526259"
  muted-text: "#5A6960"
  sage-text: "#416747"
  border-subtle: "#E5EBE5"
  success: "#14513D"
  on-success: "#FFFFFF"
  warning: "#90733B"
  on-warning: "#070707"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#14513D"
    on-primary: "#FFFFFF"
    primary-container: "#EFF5EF"
    on-primary-container: "#14513D"
    secondary: "#648B68"
    on-secondary: "#1A1A1A"
    surface: "#FAFAF6"
    on-surface: "#26352D"
    surface-container: "#FFFFFF"
    surface-container-low: "#EFF5EF"
    outline: "#E5EBE5"
```

## Typography

**Manrope** provides clean, humanist legibility for English UI, navigation, and administrative tables. **Amiri** renders classical Arabic headers, Quranic/Hadith references, and sacred phrases with editorial poise, while **Noto Nastaliq Urdu** delivers authentic, properly spaced Urdu poetry and quiz labels in RTL. (Screens supporting Hindi also load **Noto Sans Devanagari** in the document head.)

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  arabic-lg:
    fontFamily: "Amiri"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: 0px
  arabic-md:
    fontFamily: "Amiri"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  urdu-lg:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: 0px
  urdu-md:
    fontFamily: "Noto Nastaliq Urdu"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile screens use a fluid 390px frame with 16px horizontal page margins (`page-margin`) and generous vertical breathing room (`20px–24px` between major sections) above a fixed 5-item bottom navigation bar. Desktop admin screens use a 240px left sidebar paired with a fluid main workspace (`max-w-7xl`) and 24px–32px gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy is established primarily through tonal layering (`#FAFAF6` warm ivory canvas, `#EFF5EF` soft sage containers, `#FFFFFF` pure white cards) and crisp `1px` `#E5EBE5` hairline borders, paired with ultra-soft ambient shadows (`0 2px 10px rgba(20, 81, 61, 0.04)`). No heavy drop shadows, neon glows, or backdrop-blur glassmorphism.

## Shapes

Moderate, friendly rounded corners (`12px` to `18px`) create a calm, modern mobile feel without excessive pill shapes. Buttons and inputs use `12px` (`md`), primary cards use `16px` (`lg`), and featured banners use `18px` (`xl`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 18px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are calm, purposeful, and understated. Interactive state changes (button presses, quiz option selection, tab switches) respond in `120ms`, while drawers and modals enter smoothly over `220ms` with deceleration. No bouncing, looping, or decorative animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Dignified, welcoming, scholarly, and community-oriented. Avoid commercial hype or slang.
- **Capitalisation:** Title Case for screen titles and section headers; sentence case for body copy, descriptions, and form helper text.
- **Actions:** Clear verb-led labels (`Submit Answer`, `Register to Volunteer`, `Listen to Bayan`, `Download PDF`).
- **Multilingual integrity:** Urdu copy uses proper RTL (`dir="rtl"`) and Nastaliq line-heights; Arabic honorifics (`ﷺ`, `رحمۃ اللہ علیہ`) are preserved faithfully.
- **Restraint:** No emojis as UI icons; no unnecessary gradients; gold reserved for awards, certificates, and sacred highlights.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
