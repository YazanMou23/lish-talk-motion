# LISH.TALK Motion Graphics Design System

A reusable, type-safe motion graphics design system for **LISH.TALK**, built with **Remotion**, **React**, **TypeScript**, and **Tailwind CSS v4**.

## Purpose

This project provides the foundation for modular motion graphics primitives, Arabic-first typography components, reusable scene templates, centralized brand tokens, and programmable video compositions that can be previewed in Remotion Studio and rendered consistently across aspect ratios.

---

## Brand Foundation

All brand tokens live under `src/brand/` and are exported from a single entry point: `src/brand/index.ts`. Matching semantic CSS custom properties and Tailwind v4 `@theme` tokens are defined in `src/index.css`.

### 1. Brand Color Palette

| Token (`BRAND_COLORS`) | Hex Value | CSS Variable | Tailwind Utility | Intended Role |
| :--- | :--- | :--- | :--- | :--- |
| `paper` | `#EFE6D2` | `--lt-color-paper` | `bg-paper` / `text-paper` | Primary warm editorial canvas background |
| `ink` | `#161412` | `--lt-color-ink` | `bg-ink` / `text-ink` | Primary typography, structural rules, dark inverse surface |
| `accentRed` | `#D63A2F` | `--lt-color-accent-red` | `bg-accent-red` / `text-accent-red` | High-priority highlights, hooks, warnings, accent bars |
| `logoOrange` | `#FE7912` | `--lt-color-logo-orange` | `bg-logo-orange` / `text-logo-orange` | Signature brand logo & identity mark |
| `paperLight` | `#F7F1E1` | `--lt-color-paper-light` | `bg-paper-light` | Secondary cards, panels, and callout containers |
| `paperLighter` | `#FBF7EC` | `--lt-color-paper-lighter` | `bg-paper-lighter` | Elevated cards, subtle highlights, text on dark surfaces |

Semantic groupings (`SEMANTIC_COLORS`) map these exact values to `background`, `text`, `border`, and `brand` roles, with pure `ink` alpha derivations (`BRAND_ALPHA_COLORS`) for subtle borders and muted copy.

### 2. Typography Roles

| Font Family | Weights | CSS Variable / Utility | Semantic Roles |
| :--- | :--- | :--- | :--- |
| **Alexandria** | `800`, `700`, `500`, `400` | `--lt-font-display` / `font-display` | `800`: primary hooks & major headlines · `700`: secondary headlines · `500` & `400`: supporting text when available |
| **IBM Plex Sans Arabic** | `600`, `500`, `400` | `--lt-font-body` / `font-body` | Explanatory text, structured information, card copy, and source citations |
| **Cairo** | `900`, `800`, `700` | `--lt-font-numeric` / `font-numeric` | Hero numbers, percentages, statistics, and infographic emphasis |

> **Current font loading status (`unloaded`):** Real local font files for Alexandria, IBM Plex Sans Arabic, and Cairo are **not** bundled in `public/fonts/` yet. All typography components render cleanly using Arabic-compatible system fallback stacks until verified local files are added.

### 3. Video Format Profiles

| Profile (`LAYOUT_PROFILES`) | Dimensions | Aspect Ratio | Safe Margins (`T / R / B / L`) | Content Width | Intended Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `vertical` *(Primary)* | `1080 × 1920` | `9:16` | `96 / 80 / 320 / 80` | `920px` | Primary LISH.TALK short-form format for Reels, TikTok, and YouTube Shorts |
| `landscape` | `1920 × 1080` | `16:9` | `72 / 96 / 120 / 96` | `1728px` | Widescreen YouTube episodes, long-form explainers, and presentations |
| `square` | `1080 × 1080` | `1:1` | `72 / 72 / 112 / 72` | `936px` | Social feed posts for Instagram, LinkedIn, and X |

### 4. Safe-Area & Logo Placement Principles

- **Centralized margins:** All outer safe margins, content widths, and vertical clearance offsets are computed once in `src/brand/layout.ts`—never hardcoded inside individual scenes.
- **Bottom safe area:** The primary vertical format reserves `320px` at the bottom so captions, descriptions, and platform UI controls never cover core visual elements.
- **Reserved top-right logo area:** Every layout profile reserves a top-right header band anchored to `safeArea.top` and `safeArea.right`, with `logoArea.contentTopOffset` (`208px` on vertical) marking where primary content starts cleanly below the logo zone.
- **Logo integrity (`LOGO_SPEC`):** Always aligned **top-right**, `24px` clear space, `preserveAspectRatio: true`, `objectFit: "contain"`, no stretching or distortion. The real logo asset is pending in `public/logo/`.

---

## Typography System

Reusable Arabic-first typography components live in `src/components/typography/` and are backed directly by `TYPOGRAPHY_ROLES` and brand tokens.

### Available Components

| Component | Brand Role (`TYPOGRAPHY_ROLES`) | Default Size | Intended Use |
| :--- | :--- | :--- | :--- |
| `HookText` | `hook` (Alexandria 800) | `72px` | Opening hook and highest-hierarchy statement |
| `Headline` | `headline` (Alexandria 800) | `54px` | Major scene headlines (supports multi-line `\n`) |
| `Subheadline` | `subheadline` (Alexandria 700) | `40px` | Secondary headlines and section titles |
| `BodyText` | `body` / `bodyEmphasis` / `bodyRegular` (IBM Plex Sans Arabic 500/600/400) | `32px` | Explanatory text, structured points, and callout copy |
| `SupportingText` | `supporting` / `supportingRegular` (Alexandria 500/400) | `26px` | Eyebrow labels, lead-ins, and secondary context |
| `SourceText` | `source` (IBM Plex Sans Arabic 400) | `24px` | Citations, references, and attribution lines (optional `prefix`) |
| `StatNumber` | `statHero` / `statFigure` (Cairo 900/800) | `104px` / `74px` | Hero statistics and numeric callouts with `tabular-nums` |
| `StatLabel` | `statLabel` (Cairo 700) | `28px` | Units, metric descriptions, and infographic captions |
| `HighlightText` | Inline emphasis (`marker` / `accent` / `underline` / `pill`) | Inherited | Highlighted Arabic or mixed-language phrases inside text |

All components accept typed props for `direction` (`"rtl"` default, or `"ltr"`), `align` (`"start"`, `"end"`, `"right"`, `"left"`, `"center"`), semantic `color`, `fontSize`, `fontWeight`, `lineHeight`, `maxWidth`, `className`, `style`, optional `emphasis` (word/phrase emphasis), and forward-compatible `animation` props (currently static).

### Example Usage

```tsx
import {
  BodyText,
  Headline,
  HighlightText,
  HookText,
  SourceText,
  StatLabel,
  StatNumber,
} from "../components/typography";

export const ExampleBlock = () => (
  <>
    <HookText>لماذا تبدو الأوراق اليومية في ألمانيا معقّدة في البداية؟</HookText>
    <Headline>{"الخطوة الأولى\nفهم التفاصيل بوضوح"}</Headline>
    <BodyText>
      {"عند الانتقال إلى مدينة جديدة، يساعد "}
      <HighlightText variant="marker">ترتيب الخطوات</HighlightText>
      {" في تسهيل إجراءات Anmeldung و DB Navigator."}
    </BodyText>
    <StatNumber value="14" suffix="+" numeralSystem="western" color="accent" />
    <StatLabel>مثال رقم إحصائي كبير</StatLabel>
    <SourceText prefix="المصدر:">نص تجريبي لاختبار التنسيق</SourceText>
  </>
);
```

### RTL & Mixed-Direction Rules

- **Native shaping first:** Arabic strings are never manually reversed and never split into individual letters; browser-native shaping and ligatures are always preserved (`src/utils/arabicText.ts`).
- **Paragraph base direction:** Components default to `dir="rtl"` with `unicodeBidi: "isolate"` and logical `"start"` alignment (right-aligned in RTL, left-aligned in LTR).
- **Mixed Arabic + English / German:** `segmentBidiText()` detects contiguous Latin runs (including German umlauts/`ß` and multi-word English phrases) and isolates them in `<bdi dir="ltr">` without altering Arabic words or punctuation.
- **Numerals:** `StatNumber` and `formatNumeral()` preserve numerals by default (`numeralSystem="preserve"`) and support explicit `"western"` or `"arabic-indic"` formatting with bidi-isolated numeric runs so signs (`+`, `%`, `:`) never flip.
- **Layout helpers:** `src/utils/arabicText.ts` provides `measureTextWidth()`, `estimateLineCount()`, `fitFontSizeToWidth()`, `splitTextByHighlight()`, and `splitWordsPreservingWhitespace()` for whole-word measurement and future kinetic emphasis.

### Adding Real Local Font Files Later

Font loading lives in `src/brand/fonts.ts` and is strictly separated from typography components.

1. Place verified font files (`.woff2` recommended; `.woff`, `.ttf`, and `.otf` are also supported) into `public/fonts/` using the expected names listed in `EXPECTED_LOCAL_FONT_MANIFEST`:
   - **Alexandria:** `Alexandria-ExtraBold.woff2` (`800`), `Alexandria-Bold.woff2` (`700`), `Alexandria-Medium.woff2` (`500`), `Alexandria-Regular.woff2` (`400`)
   - **IBM Plex Sans Arabic:** `IBMPlexSansArabic-SemiBold.woff2` (`600`), `IBMPlexSansArabic-Medium.woff2` (`500`), `IBMPlexSansArabic-Regular.woff2` (`400`)
   - **Cairo:** `Cairo-Black.woff2` (`900`), `Cairo-ExtraBold.woff2` (`800`), `Cairo-Bold.woff2` (`700`)
2. Register **only the verified files that exist on disk** in `FONT_LOADING_CONFIG.registeredFaces` inside `src/brand/typography.ts` (for example `{ family: "Alexandria", weight: 800, style: "normal", publicPath: "fonts/Alexandria-ExtraBold.woff2", format: "woff2" }`).
3. Compositions calling `useBrandFonts()` automatically block rendering deterministically via Remotion's `delayRender()` / `continueRender()` until every registered `FontFace` finishes loading. Until files are registered, `useBrandFonts()` returns immediately in `"unloaded"` fallback mode without making any file requests.

### Previewing the Typography Test Composition

1. Start Remotion Studio:
   ```bash
   npm run dev
   ```
2. Select **`TypographyTest`** (`1080 × 1920`, `30 fps`) in the Remotion Studio sidebar to inspect the Arabic hook, two-line headline, body copy, highlighted phrase, mixed Arabic/English line, Western & Arabic-Indic numerals, hero statistic, citation line, and vertical safe-area spacing.

---

## Visual Component Library

Reusable static visual components live under `src/components/` (`backgrounds/`, `shapes/`, `cards/`) and can be imported either from their category folder or from the unified `src/components` barrel. All components consume centralized tokens from `src/brand`, require zero external images, and render deterministically in Remotion.

### Available Visual Components

| Category | Component | Purpose |
| :--- | :--- | :--- |
| **Paper Backgrounds** (`src/components/backgrounds`) | `PaperBackground` | Full-frame (`<AbsoluteFill>`) or container paper canvas with brand paper color, vignette, and procedural grain |
| | `PaperTexture` | Deterministic SVG `feTurbulence` + fiber overlay with configurable `intensity`, `variant` (`fine` / `warm` / `fibrous`), and `seed` |
| | `PaperSurface` | Layered paper panel with brand surface tone, padding, radius, border, elevation (`none` / `subtle` / `crisp`), and subtle texture |
| **Paper Cutouts** (`src/components/backgrounds`) | `PaperCutout` | Deterministic torn-edge cutout container (`clip-path: polygon(...)`) with contour-following drop shadow and automatic tear padding |
| | `TornPaperEdge` | Standalone deterministic SVG torn paper strip (`top` / `right` / `bottom` / `left`) with optional deckled stroke |
| | `PaperLayer` | Stacked editorial paper sheet with configurable offset backing sheet, rotation angle, border, and z-index |
| **Shapes** (`src/components/shapes`) | `Circle` | 1:1 aspect-ratio vector circle with inset stroke safety and optional centered children |
| | `Rectangle` | Sharp-cornered vector rectangle with configurable fill, stroke, dash pattern, and opacity |
| | `RoundedRectangle` | Vector rounded rectangle using brand `RADII` tokens |
| | `Line` | Horizontal or vertical SVG rule with configurable thickness, caps, and dash pattern |
| | `Arrow` | Directional SVG arrow (`left` default for Arabic RTL, `right`, `up`, `down`) preserving aspect ratio |
| | `Divider` | Editorial layout divider (`solid` / `dashed` / `double` / `accent` red bar) for horizontal or vertical splits |
| **Information Cards** (`src/components/cards`) | `InfoCard` | Editorial info card with optional eyebrow, title, RTL/LTR start-edge accent bar, body content, and footer citation |
| | `QuoteCard` | Pull-quote card with vector quotation mark, `BodyText` emphasis, optional author, and `SourceText` attribution |
| | `StatisticCard` | Infographic card combining `StatNumber`, `StatLabel`, optional context, and `SourceText` |
| | `ComparisonCard` | Two-column (`row`) or stacked (`column`) comparison card with badges, vertical/horizontal dashed `Divider`, and RTL/LTR support |

### Import & Usage Examples

```tsx
import {
  Arrow,
  ComparisonCard,
  InfoCard,
  PaperBackground,
  PaperCutout,
  PaperLayer,
  QuoteCard,
  StatisticCard,
  TornPaperEdge,
} from "../components";

export const ExampleVisualLayout = () => (
  <PaperBackground color="canvas" textureIntensity={0.32}>
    <InfoCard eyebrow="معلومة سريعة" title="عنوان البطاقة" accentBar>
      محتوى توضيحي مبني على مكونات الطباعة والورق الخاصة بـ LISH.TALK.
    </InfoCard>

    <StatisticCard value="24" suffix="+" label="مثال رقم" statSize={84} />

    <PaperCutout edges={["top", "bottom"]} color="surfaceElevated" seed={101}>
      قصاصة ورقية بحواف ممزقة ثابتة بين كل الإطارات.
    </PaperCutout>

    <Arrow direction="left" length={80} color="accent" />
  </PaperBackground>
);
```

### Styling & Customization Options

- **Colors:** Pass semantic surface (`"canvas"`, `"surface"`, `"surfaceElevated"`, `"inverse"`, `"accent"`), border (`"subtle"`, `"medium"`, `"strong"`, `"accent"`), or brand color keys (`"paper"`, `"ink"`, `"accentRed"`, `"logoOrange"`, `"paperLight"`, `"paperLighter"`).
- **Spacing, Radii & Borders:** Pass keys from `SPACING` (`0`–`40`), `RADII` (`"none"`, `"sm"`, `"md"`, `"lg"`, `"xl"`, `"pill"`), and `BORDER_WIDTHS` (`"hairline"`, `"regular"`, `"medium"`, `"thick"`, `"accentBar"`) or numeric pixel overrides.
- **Determinism:** `PaperTexture`, `PaperCutout`, and `TornPaperEdge` accept integer `seed` props backed by pure hashing—never `Math.random()`—so every frame renders identically.
- **RTL & Overrides:** All cards and surfaces default to `direction="rtl"`, support `direction="ltr"` and logical `align`, and accept `className` and `style` overrides cleanly.

### Previewing Visual Components in Remotion Studio

1. Run `npm run dev` to launch Remotion Studio.
2. Select **`VisualComponentsTest`** (`1080 × 1920`, `30 fps`) to inspect paper backgrounds, surface tones, geometric shapes, all four card variants, stacked paper layers, cutouts, and torn edges within the vertical safe areas.

---

## Scene Architecture

Data-driven editorial scenes live under `src/scenes/` and assemble full Arabic explainer videos without duplicating layout, safe-area, or rendering boilerplate.

### Available Scene Categories

| Scene Component | Type (`SceneType`) | Visual Composition Approach |
| :--- | :--- | :--- |
| `HookScene` | `"hook"` | Open-paper editorial headline over a dual-cutout or hero-cutout collage stage with torn lower backdrop |
| `QuestionScene` | `"question"` | Split contrasting paper planes (`paperLighter` vs `paper`) with subtle negative-space `؟` watermark and counterpoint sheet |
| `ExplanationScene` | `"explanation"` | Editorial magazine column with phrase highlights, structured key points, and single or dual photographic cutout collage |
| `ComparisonScene` | `"comparison"` | Two-sided light-vs-ink editorial diptych (`editorial-diptych`), stacked sheets, or `ComparisonCard` mode |
| `StatisticsScene` | `"statistics"` | Monumental centered `Cairo` numeral on a torn-paper focal band with optional secondary metrics or cutout |
| `WarningScene` | `"warning"` | Torn-paper crimson warning centerpiece (`PaperCutout`) paired with an alert stamp and layered calm note |
| `SourceScene` | `"source"` | Clean archival reference dossier with configurable official source names, LTR-isolated URLs, and disclaimer |
| `OutroScene` | `"outro"` | Layered paper-collage closing takeaway, CTA cutout, and LISH.TALK brand identity lockup |

### Data-Driven Rendering & Asset Slots

- **`SceneRenderer` & `StoryboardRenderer`** (`src/scenes/SceneRenderer.tsx`): Dispatches strongly typed `SceneConfig` items to their dedicated scene components and sequences full `StoryboardConfig` timelines deterministically via `computeStoryboardTimeline()` and Remotion `<Sequence>` frames.
- **`CutoutAssetSlot`** (`src/scenes/shared/CutoutAssetSlot.tsx`): Accepts a configurable `CutoutAssetSpec`. When `publicPath` is supplied (e.g. a real transparent PNG/WebP inside `public/images/`), it renders via `<Img src={staticFile(publicPath)}>` with `objectFit: "contain"`. Until real photographic assets exist, it renders a clearly labeled neutral studio placeholder.

### Previewing the Demo Storyboard Composition

1. Run `npm run dev` to launch Remotion Studio.
2. Select **`ResidenceAndCitizenshipTest`** (`1080 × 1920`, `30 fps`, `1,080` frames / `36s`) to scrub through all 9 scenes (covering all 8 scene categories) defined in `src/data/residenceAndCitizenshipStoryboard.ts`.

---

## Project Structure

```text
lish-talk-motion/
├── public/                 # Static assets served by Remotion
│   ├── audio/              # Music, narration, and sound effects
│   ├── fonts/              # Local font files (currently empty — fallback mode)
│   ├── images/             # Raster images and illustrations
│   ├── logo/               # Brand logo assets (pending)
│   └── textures/           # Grain, overlays, and surface textures
├── src/
│   ├── audio/              # Audio helpers, cues, and sound wrappers
│   ├── brand/              # Brand foundation tokens & local font loader
│   │   ├── colors.ts       # Palette, alpha ink shades, and semantic colors
│   │   ├── fonts.ts        # Deterministic Remotion local font loading architecture
│   │   ├── layout.ts       # Spacing scale, radii, safe areas, and format profiles
│   │   ├── logo.ts         # Top-right logo placement and aspect-ratio spec
│   │   ├── typography.ts   # Font families, weights, fallback stacks, and roles
│   │   └── index.ts        # Public barrel export (`src/brand`)
│   ├── components/
│   │   ├── backgrounds/    # Paper backgrounds, texture, surfaces, cutouts & torn edges
│   │   ├── cards/          # InfoCard, QuoteCard, StatisticCard, ComparisonCard
│   │   ├── logo/           # Logo reveal and brand watermark components
│   │   ├── motion/         # Shared motion primitives and animation wrappers
│   │   ├── shapes/         # Circle, Rectangle, RoundedRectangle, Line, Arrow, Divider
│   │   ├── typography/     # Arabic-first typography components (9 primitives)
│   │   └── index.ts        # Unified component library barrel (`src/components`)
│   ├── compositions/       # Video compositions (`TypographyTest`, `VisualComponentsTest`, `ResidenceAndCitizenshipTest`)
│   ├── data/               # Data-driven storyboards (`residenceAndCitizenshipStoryboard.ts`)
│   ├── scenes/             # Scene architecture (`SceneRenderer`, `shared/`, 8 scene categories)
│   ├── types/              # Shared TypeScript interfaces and typography types
│   ├── utils/              # Arabic bidi/text helpers, token resolvers & paper geometry
│   ├── Composition.tsx     # Starter composition (`MyComp`)
│   ├── Root.tsx            # Remotion root composition registry
│   ├── index.css           # Tailwind v4 entry point + LISH.TALK CSS variables
│   └── index.ts            # Remotion registerRoot entry point
├── remotion.config.ts      # Remotion CLI & bundler configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

---

## Development Commands

Install dependencies:

```bash
npm install
```

Start Remotion Studio for interactive preview:

```bash
npm run dev
```

Create a production bundle:

```bash
npm run build
```

Run ESLint and TypeScript type-checking (`eslint src && tsc`):

```bash
npm run lint
```

Render a video composition:

```bash
npx remotion render
```
