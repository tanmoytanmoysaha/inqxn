# Design Brief

## Direction

INQXN — Gen Z premium entrepreneurship matchmaking platform with teal-to-blue gradient accents (#00C9A7 → #0099FF) and yellow/gold accents (#FFD43B, #FFA500) on deep navy background, matching official logo identity.

## Tone

Maximalist Gen Z premium: teal-to-blue gradient text on headings, glassmorphism cards with refined taste, gold accents on active CTAs, smooth micro-animations — confident digital native aesthetic grounded in INQXN brand DNA.

## Differentiation

Logo-inspired teal-to-blue gradient text on section headings, gold highlight accents on buttons/badges, glassmorphic cards with subtle backdrop blur and gradient borders create memorable brand moments exclusive to INQXN.

## Color Palette

| Token      | OKLCH           | RGB Approx       | Role                         |
| ---------- | --------------- | ---------------- | ---------------------------- |
| background | 0.1 0.02 280    | #0a0e27          | Deep navy dark, cool cream   |
| foreground | 0.95 0.01 280   | #f5f7fb          | Text, high contrast          |
| card       | 0.15 0.025 280  | #141828          | Glassmorphic cards, layered  |
| primary    | 0.7 0.23 175    | #00c9a7→#0099ff  | Teal-to-blue gradient        |
| accent     | 0.78 0.2 50     | #ffd43b→#ffa500  | Yellow/gold highlights       |
| success    | 0.72 0.2 150    | #5fb380          | Positive metric trends       |
| muted      | 0.2 0.03 280    | #1a202c          | Secondary surfaces           |
| Reactions  | Per type        | —                | 9 distinct hues for feedback |

## Typography

- Display: Space Grotesk — tech-forward, geometric, headings with teal-blue gradient text
- Body: Bricolage Grotesque — contemporary, premium, body text and UI labels
- Mono: Geist Mono — technical content, code blocks
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-bold`, label `text-xs font-semibold tracking-widest`, body `text-sm`

## Elevation & Depth

Layered shadow hierarchy: subtle cards via `shadow-subtle`, elevated depth via `shadow-elevated`, glassmorphic cards with `shadow-glass-sm`, glow accents on primary/accent elements for brand moments without overwhelming visual density.

## Structural Zones

| Zone    | Background    | Border              | Notes                                      |
| ------- | ------------- | ------------------- | ------------------------------------------ |
| Header  | card/8 blur   | border/30 opacity   | Glassmorphic with `glass-card` utility     |
| Content | bg + sections | —                   | Alternating muted/5 for rhythm             |
| Cards   | card/40 blur  | teal-blue gradient  | `glass-card` + `gradient-border` stack     |
| CTA     | accent/gold   | gold/50 opacity     | Primary button with glow pulse animation   |
| Footer  | muted/10      | border/30           | Subtle top border matching header          |

## Spacing & Rhythm

Section gaps at 6rem (landing→dashboard), card clusters at 1.5rem, micro-spacing 0.25rem for form inputs; consistent 2rem padding for content frames creates breathing room aligned to Gen Z editorial style — no cramped layouts.

## Component Patterns

- Buttons: Primary teal-to-blue gradient with white text, hover scale + glow, gold accent variant with pulse, secondary muted with teal border, destructive red with opacity pulse
- Cards: `glass-card` utility (rounded-lg, backdrop blur, border), teal-blue gradient-border stack for featured cards, shadow-elevated for depth
- Badges: Gold accent with pill shape (rounded-full), teal-blue text gradient on premium badges
- Reactions: 9 distinct colors (love red, celebrate gold, thoughtful teal, clap yellow, support green, vote-up cyan, vote-down indigo, star gold, share teal), pill badges with hover scale & count display
- Business Cards: Glassmorphic header with gradient overlay + company logo, metrics grid for followers/engagement, action buttons (follow, view analytics)
- Analytics Charts: Line/area charts with multi-color traces, metric cards with value + percentage change, period selector (7/30/90 days)
- Valuation Tool: Revenue input form, range card with industry multiples, visual breakdown of valuation bands with color gradients
- Rating Scorecard: 5-dimension radial chart, color-gradient score badge (0–100), dimension detail tooltips, weighted score calculation

## Motion

- Entrance: `animate-fade-in` + `animate-slide-up` staggered (0.1s between elements), cubic-bezier(0.4, 0, 0.2, 1) for smoothness
- Hover: `scale-105 transition-smooth` on interactive cards, `glow-primary`/`glow-accent` pulse on CTAs
- Decorative: `animate-pulse-glow` on accent elements, 2s loop for ambient motion without distraction
- Reactions: `animate-bounce-in` on new reaction badges (0.4s spring curve), `animate-float-up` on metric updates
- Analytics: `animate-meter-fill` for score bars (0.8s ease-out), fade transitions on chart data updates

## Constraints

- No raw hex or RGB colors — OKLCH tokens only in components
- Teal-blue and gold accents used sparingly — only on primary CTAs, active states, featured cards, and badges
- All shadows via theme tokens (`shadow-elevated`, `shadow-glass-sm`, `glow-primary`, `glow-accent`) — no custom box-shadow in components
- Glassmorphic cards require backdrop blur context (not available on root background)

## Signature Detail

Teal-to-blue gradient text combining with gold accent highlights and glassmorphic card borders — creates premium, distinctive brand identity matching INQXN logo and unique within networking platform category. Extended with 9-color reaction system that mirrors social feedback hierarchy (love/celebrate warmth, thoughtful/support coolness, voting clarity) and analytics visualizations that elevate metric communication beyond generic dashboard UI.
