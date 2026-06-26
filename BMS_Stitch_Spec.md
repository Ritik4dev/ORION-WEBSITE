# BRIDGE MONITORING SYSTEM — COMPLETE WEBSITE BUILD SPECIFICATION
## Team Chandra Shekhar | CM Shri School | Robotics Bootcamp Tech 4 Future 2026
### Prepared for: Google Stitch AI Interface Builder

---

## ⚠️ INSTRUCTIONS FOR AI (READ FIRST)

You are building a complete portfolio website for an autonomous AI-powered bridge inspection robot called the **Bridge Monitoring System (BMS)**, built by **Team Chandra Shekhar** from CM Shri School.

**Design Language:** Brutalist-Industrial. Think circuit boards, telemetry dashboards, technical engineering drawings. NOT a clean minimal startup site.

**Before building, ask the user to provide these assets:**

### 📥 REQUIRED USER INPUTS — ASK IN ORDER:

```
PROMPT 1: "Upload your robot/hardware photo for the Hero section background (top-down or angle shot of the BMS robot)"
PROMPT 2: "Upload a group or individual photo of Team Leader RITIK RAJ"
PROMPT 3: "Upload a photo of Hardware Lead BHAVESH KAUSHIK"
PROMPT 4: "Upload a photo of CAD & Docs lead ANSH"
PROMPT 5: "Upload a photo of Hardware member MAYANK"
PROMPT 6: "Upload a photo of Hardware/Software/Research member RAJESH"
PROMPT 7: "Upload a photo of Primary Mentor OM MAHADESHWAR"
PROMPT 8: "Upload a photo of Co-Mentor DEVENDRA PAWAR (or skip)"
PROMPT 9: "Paste your GitHub repository URL (or type SKIP)"
PROMPT 10: "Paste your YouTube demo video URL (or type SKIP)"
PROMPT 11: "Upload your CAD files ZIP (or paste Google Drive link, or type SKIP)"
PROMPT 12: "Upload your firmware/code ZIP (or paste GitHub link, or type SKIP)"
PROMPT 13: "Upload your project report PDF (or type SKIP)"
PROMPT 14: "Paste a quote from Mentor Om Mahadeshwar about your project (or type SKIP to use default)"
PROMPT 15: "Upload any build/testing process photos for the Journey section (upload multiple, or type SKIP)"
```

**If user types SKIP for any input:** Use a styled placeholder (initials avatar for photos, disabled card for downloads, default quote for mentor).

---

## PART A — DESIGN SYSTEM

### Color Tokens (Tailwind Custom)
```
background:              #f8f9fa
surface:                 #f8f9fa
surface-container-low:   #f3f4f5
surface-container-high:  #e7e8e9
on-surface:              #191c1d        ← main dark / border color
on-surface-variant:      #5b4137
inverse-surface:         #2e3132        ← dark card background

primary:                 #a63b00        ← dark burnt orange (nav active, logo)
primary-container:       #ff5f00        ← bright orange (accents, icons, shadows)
primary-fixed:           #ffdbce

secondary:               #0042c7        ← dark blue
secondary-container:     #0056fd        ← bright blue (progress bars, icons)
secondary-fixed:         #dce1ff
secondary-fixed-dim:     #b6c4ff

outline:                 #8f7065
outline-variant:         #e4bfb1
error:                   #ba1a1a
on-error:                #ffffff
on-primary:              #ffffff
```

### Typography
```
FONT 1 — Bebas Neue [Google Fonts]
  Use for: ALL section headings, hero title, nav brand, stat numbers, card headers
  Sizes: Display (120px/-0.02em), Headline-lg (64px/0.02em), Headline-md (32px)
  Always UPPERCASE

FONT 2 — JetBrains Mono [Google Fonts]
  Use for: ALL labels, tags, data readouts, badge text, nav links, button text, captions
  Size: 12px/0.05em letter-spacing
  Always UPPERCASE and tracked

FONT 3 — Hanken Grotesk [Google Fonts]
  Use for: Body paragraphs only
  Sizes: body-lg (18px/28px), body-md (16px/24px)
```

### Borders & Shadows (CRITICAL — BRUTALIST STYLE)
```
Standard border:    2px solid #191c1d (on-surface)
Heavy border:       4px solid #191c1d
Accent border:      2px solid #ff5f00 (primary-container)

Standard shadow:    4px 4px 0 #191c1d   ← this is the brutalist offset shadow
Heavy shadow:       8px 8px 0 #191c1d
Orange glow:        0 0 20px rgba(166,59,0,0.4)

Border radius:      ZERO (rounded-none everywhere)
  Exception:        Full (9999px) for pill badges only
```

### Spacing
```
Page max-width:     1440px
Desktop padding:    64px sides
Mobile padding:     16px sides
Section gap:        24px gutter
```

### Ghost Grid Background
```css
/* Apply to <body> */
background-image:
  linear-gradient(to right, #e7e8e9 1px, transparent 1px),
  linear-gradient(to bottom, #e7e8e9 1px, transparent 1px);
background-size: 24px 24px;
background-color: #f8f9fa;
```

---

## PART B — GLOBAL ANIMATIONS (APPLY TO ALL PAGES)

### 1. Running Animated Lines (AMBIENT BACKGROUND EFFECT)
```
4 animated dotted lines float across the page at all times:
- TOP: horizontal orange line, flows LEFT direction, 30% opacity
- BOTTOM: horizontal orange line, flows RIGHT direction (reverse), 30% opacity  
- LEFT: vertical blue line, flows DOWN direction, 30% opacity
- RIGHT: vertical blue line, flows UP direction (reverse), 30% opacity

CSS:
  background: repeating-linear-gradient(90deg, #a63b00 0, #a63b00 10px, transparent 10px, transparent 20px)
  background-size: 40px 100%
  animation: flow-h 4s linear infinite
  @keyframes flow-h { from{background-position:0 0} to{background-position:-40px 0} }
  
  Same for vertical but 180deg gradient, background-size: 100% 40px, animation flow-v
```

### 2. Scroll Progress Bar
```
Fixed at top of viewport, z-index: 9999
Height: 3px
Background: linear-gradient(90deg, #ff5f00, #0056fd)
transform-origin: left center
Scales scaleX(0→1) as user scrolls page
Updates on every scroll event
```

### 3. Custom Cursor (Desktop Only)
```
18x18px circle, border: 1.5px solid rgba(255,95,0,0.6), no fill, border-radius 50%
Follows mouse with slight lag (CSS transition 0.1s)
On hover over buttons/cards: grows to 44px, fills rgba(255,95,0,0.08)
Hide on touch devices
```

### 4. Hero Glitch Reveal (Page Load)
```
@keyframes glitch-reveal:
  0%:   { opacity:0; transform: translateY(20px) skewX(-10deg); filter: blur(5px) }
  30%:  { opacity:0.8; transform: translateY(-5px) skewX(5deg); filter: blur(0) }
  40%:  { opacity:0.5; transform: translateY(0) skewX(0) }
  50%:  { opacity:1; transform: translateY(0) scale(1.02) }
  100%: { opacity:1; transform: translateY(0) scale(1) }
duration: 1s, forwards, cubic-bezier(0.25,0.46,0.45,0.94)
Apply to: Hero H1 title
```

### 5. Scan Line Sweep (Hero Background)
```
A white gradient stripe sweeps across the hero background image every 4 seconds
CSS: position:absolute, left:-100%, width:100%, height:100%
background: linear-gradient(90deg, transparent, rgba(255,95,0,0.2), transparent)
@keyframes scan-sweep { 0%{transform:translateX(0)} 100%{transform:translateX(200%)} }
animation: scan-sweep 4s ease-in-out infinite
```

### 6. Circle Zoom Magnifier (Hero)
```
On hover over hero background image area:
  - 150px circular lens appears at cursor position
  - Shows 2.5x magnified version of image under cursor
  - Orange border: #ff5f00
  - Surrounding area gets 60% ivory veil (box-shadow: 0 0 0 9999px rgba(248,249,250,0.6))
  - Small label above lens shows scan data: 
    * Near ESC area: "ESC_MODULE_OK" (blue border)
    * Center: "ROTOR_HUB_ALIGNED" (orange border)
    * Default: "FRAME_COORD_X{n}:Y{n}" (dark border)
```

### 7. Marquee Ticker
```
Infinite left-scroll: animation: marquee-x 20s linear infinite
Pause on hover: animation-play-state: paused
Duplicate content twice for seamless loop
```

### 8. Scroll Reveal Cards
```
IntersectionObserver: threshold 0.1
Before: opacity:0; transform:translateY(30px)
After:  opacity:1; transform:translateY(0); transition: 0.6s ease-out
Stagger delays: 1st child 0.1s, 2nd child 0.3s, 3rd child 0.5s
```

### 9. Stat Counter Animation
```
On scroll into view: numbers count up from 0 to target value
Duration: 2s, ease-out
Use requestAnimationFrame for smooth counting
For percentage values: round to 1 decimal
```

### 10. Terminal Typewriter (AI Section)
```
When #ai-terminal section enters viewport (IntersectionObserver):
Type lines one at a time, character by character
Speed: 40ms per character
Delay between lines: 600ms
Blinking cursor █ at current position
Lines:
  Line 1 [dim]:    > bms-ai --model yolov8m --input /dev/cam0
  Line 2 [info]:   > Loading weights... [52.7 MB]     ← green
  Line 3 [info]:   > Model ready. Camera: 1080p @ 30fps
  Line 4 [dim]:    > Analyzing frame #0847...
  Line 5 [dim]:    ─────────────────────────────────────────
  Line 6 [danger]: ⚠ CRACK DETECTED                        ← red
  Line 7 [warn]:     Width  → 2.4 mm                       ← amber
  Line 8 [warn]:     Length → 14.2 mm
  Line 9 [danger]:   Severity → DANGER
  Line 10 [dim]:   ─────────────────────────────────────────
  Line 11 [success]: > Alert dispatched via ESP32 [UNIT-02]  ← green
  Line 12 [success]: > Frame saved: bms_0847.jpg
  Line 13 [success]: > Report updated: bridge_14a.json
  
  Then: blinking cursor █ (0.8s blink, color #ff5f00)
  Then: restart after 8s pause
  
Color system: dim=#ffffff40, info=#3FBF6F, warn=#FFBD2E, danger=#FF6B6B, success=#3FBF6F
Terminal background: #080812
Font: JetBrains Mono 13px, line-height 2
```

### 11. FAQ Accordion
```
Click question → answer panel expands (height: 0 → auto)
CSS transition: max-height 0.4s ease-out
Arrow icon rotates 0→180deg on open
Only one open at a time (closing others)
Border-bottom 2px on-surface between items
```

### 12. Typewriter Word Cycle
```
Element: #typewriter (inline in hero)
Words: ["AUTONOMOUS", "AI-POWERED", "PRECISION-BUILT"]
Type speed: 100ms per char
Delete speed: 50ms per char
Hold at full word: 2000ms
Loop infinitely
Cursor: blinking | in primary-container color
```

### 13. Brutalist Button Hover
```
.btn-brutal::after { content:''; position:absolute; top:4px; left:4px; width:100%; height:100%; background:#191c1d; z-index:-1; }
On hover: transform translate(-2px,-2px); ::after top:6px; left:6px;
On click: transform translate(2px,2px); ::after top:2px; left:2px;
```

### 14. Card Hover Effects
```
All cards: hover:translate-y(-4px), transition 0.2s
Dark cards: hover border-color changes to primary-container #ff5f00
Stat row items: hover:scale(1.05) on number, transition 0.2s
```

### 15. Staggered Process Cards (How It Works)
```
6 cards animate in sequence on scroll into view
Stagger: 0.15s per card (total 0.9s for all 6)
From: opacity:0, transform:translateY(40px)
To: opacity:1, transform:translateY(0)
Duration per card: 0.6s, ease-out
```

### 16. Glitch Effect on Images
```
Apply to robot/hardware images:
::before (orange overlay, clip-path polygon, animate glitch 2s infinite alternate-reverse)
::after (blue overlay, different clip-path polygon, animate glitch 3s infinite alternate)
@keyframes glitch: { 20%: translate(-2px,2px); 40%: translate(-2px,-2px); 60%: translate(2px,2px); 80%: translate(2px,-2px) }
```

### 17. Section Number Watermark
```
Large Bebas Neue number (e.g., "01", "02") positioned behind section content
font-size: 200px, color: transparent, -webkit-text-stroke: 1.5px rgba(25,28,29,0.06)
Parallax: moves at 0.3x scroll speed
```

---

## PART C — NAVIGATION

```
Component: Fixed top nav, full-width, z-index: 50

Left: Brand text — "TEAM_CHANDRA_SHEKHAR | BMS"
      Font: Bebas Neue, headline-md (32px)
      Color: primary (#a63b00)
      Letter-spacing: tight

Center (desktop): Nav links in JetBrains Mono 12px UPPERCASE
  → SYSTEMS      (href: #systems)
  → TELEMETRY    (href: #telemetry)
  → DIAGNOSTICS  (href: #diagnostics)
  → TEAM         (href: #team)
  → RESOURCES    (href: #resources)
  
  Active link style: color primary, border-bottom 2px primary, font-bold
  Hover style: bg-primary, text-on-primary, translate(-2px,-2px) [brutalist]

Right: 
  → Search icon (Material Symbols: "search") — desktop only
  → "DEPLOY" button (brutalist style, pulsing, links to #contact)
    bg: #191c1d, text: white, border: 2px #191c1d, shadow: 4px 4px 0 #a63b00
    animation: pulseSubtle 2s infinite

Scroll behavior: 
  - At top: background transparent, no border
  - After 80px scroll: bg-surface/90, backdrop-blur-md, border-b-2 on-surface

Mobile (< 768px):
  Show hamburger icon (3 bars → X when open)
  Full-screen overlay menu on open:
    background: #f8f9fa
    Links: Bebas Neue, 40px, centered, full-width, separated by 2px borders
    Each link closes menu on click
    Animate overlay: opacity + clip-path from top
```

---

## PART D — SECTION SPECIFICATIONS (BUILD IN THIS ORDER)

---

### SECTION 1 — HERO

```
ID: #hero
bg: surface-container-low (#f3f4f5)
border-bottom: 2px solid on-surface
min-height: 100vh
padding-top: 80px (nav height)
overflow: hidden

BACKGROUND LAYER (z-index: 0):
  → If user provides robot image: display it full-cover, opacity 40-50%, mix-blend-mode: darken
  → If no image: Use ghost-grid background with animated running lines more visible
  → Overlay crosshairs: 1px horizontal line at 50% + 1px vertical line at 50%, color secondary-container/50%
  → Scan line sweep animation (see Global Animations #5)
  → Circle zoom magnifier on hover (see Global Animations #6)

FOREGROUND (z-index: 10):
  → White/surface glassmorphism box: bg-surface/80, backdrop-blur-md, border-2 on-surface
  → Box shadow: 8px 8px 0 #a63b00 (orange brutalist shadow)
  → Corner accent top-right: 12px L-shape, border-t-4 border-r-4, color secondary-container
  → Corner accent bottom-left: 12px L-shape, border-b-4 border-l-4, color primary-container
  → Max-width: 3xl (768px), centered
  → Padding: 64px desktop, 32px mobile

  Inside box TOP TO BOTTOM:

  [LABEL TAG]
  Text: "VIEW: TOP_DOWN_RIG_01"
  Style: border-2 on-surface, bg-surface, px-4 py-2, font JetBrains Mono, UPPERCASE, shadow 4px 4px 0 #191c1d, inline-block, mb-8

  [MAIN HEADLINE — GLITCH REVEAL ANIMATION]
  Line 1: "BRIDGE"    — Bebas Neue 120px, color: on-surface
  Line 2: "MONITORING" — Bebas Neue 120px, color: on-surface
  Line 3: "SYSTEM"    — Bebas Neue 120px, color: primary-container (#ff5f00)
  All uppercase, line-height: 110px
  animation: hero-glitch-reveal 1s forwards (see Animations #4)

  [TYPEWRITER LINE — below headline]
  Container: border-left 4px on-surface, pl-4, inline-block, h-8
  Inside: JetBrains Mono 12px, color: primary, UPPERCASE
  Element ID: #typewriter
  Cycles through: ["AUTONOMOUS", "AI-POWERED", "PRECISION-BUILT"]
  Blinking cursor: border-right 2px primary-container

  [TAGLINE — paragraph]
  Text: "An AI-powered reverse-thrust robot that autonomously climbs bridge surfaces — detecting cracks with 80% accuracy, measuring dimensions, and classifying severity. Zero human entry. Real-time wireless alerts via ESP32."
  Font: Hanken Grotesk 18px, color on-surface-variant, max-width: lg, center-aligned, mb-10

  [CTA BUTTONS — 3 in a row, wrap on mobile]
  Button 1: "EXPLORE SYSTEM ↗" + radar icon
    bg: on-surface (#191c1d), text: surface (white)
    brutalist style, hover: box-shadow 0 0 20px rgba(166,59,0,0.4) + scale(1.05)
    href: #systems
  Button 2: "MEET THE TEAM"
    bg: surface, text: on-surface
    brutalist style, hover: bg surface-container-high
    href: #team
  Button 3: "VIEW RESEARCH"
    bg: surface, text: on-surface
    brutalist style, hover: bg surface-container-high
    href: #resources

  [FLOATING DATA TAGS — decorative, desktop only]
  Tag 1: "STATUS: ONLINE"
    Position: absolute, top-8, left-[-20px], rotate-[-5deg]
    bg: secondary-container, text: white, JetBrains Mono, shadow 4px 4px 0 #191c1d
  Tag 2: "SYS_VOLTAGE_NOMINAL"
    Position: absolute, bottom-16, right-[-20px], rotate-[3deg]
    bg: primary, text: white, JetBrains Mono, shadow 4px 4px 0 #191c1d
  Tag 3: "AI_MODEL: YOLOV8M"
    Position: absolute, top-16, right-[-20px], rotate-[2deg]
    bg: inverse-surface, text: secondary-fixed, JetBrains Mono, shadow 4px 4px 0 #191c1d

  [SCHOOL BADGE — bottom of box]
  Text: "CM SHRI SCHOOL // ROBOTICS BOOTCAMP TECH 4 FUTURE 2026"
  Style: JetBrains Mono 10px, color on-surface-variant, border-top 1px outline-variant, pt-4, mt-4

ANIMATION ON LOAD:
  → Hero box: slide-up-stagger (0.6s ease-out, delay 0.2s)
  → Headline: glitch-reveal after 0.4s
  → Typewriter: starts after 1.5s
  → Floating tags: fade-in after 0.8s with slight rotation spring
```

---

### SECTION 2 — MARQUEE DIVIDER

```
bg: on-surface (#191c1d)
border-y: 4px solid primary (#a63b00)
height: auto (fits content)
padding: 12px 0
z-index: 20

Content (duplicated for seamless loop):
  "// MECHANICAL PRECISION GUARANTEED" 
  ⚡ [bolt icon, orange]
  "AI CRACK DETECTION ACTIVE"
  ⚡
  "YOLOv8M NEURAL NET DEPLOYED"
  ⚡
  "TEAM CHANDRA SHEKHAR // CM SHRI SCHOOL"
  ⚡
  "ESP32 TELEMETRY SYNCED"
  ⚡
  "₹15,000 BUILD // MIT OPEN SOURCE"
  ⚡
  "REVERSE THRUST ADHESION ENABLED"
  ⚡

Font: JetBrains Mono 12px, color secondary-fixed (#dce1ff), UPPERCASE, tracked
Animation: marquee-x 20s linear infinite
Pause on hover
```

---

### SECTION 3 — TELEMETRY (PROBLEM + STATS)

```
ID: #telemetry
padding: 96px 64px
max-width: 3xl centered (matching hero box width)
position: relative

SECTION NUMBER WATERMARK (behind content):
  "01" — Bebas Neue 200px, text-stroke only, opacity 6%

SECTION HEADER:
  Font: Bebas Neue 64px, UPPERCASE, centered
  Text: "LIVE  " + "TELEMETRY" (TELEMETRY in primary-container color)
  Subtext: JetBrains Mono 12px, color on-surface-variant, "STRUCTURAL INTEGRITY METRICS // INDIA BRIDGE DATABASE"

STAT ROW (3 horizontal items, full-width, separated by 2px borders):
  Layout: grid 3 cols, each cell border-right-2 on-surface (last no right border)
  Each stat:
    → Label: JetBrains Mono 12px UPPERCASE, color on-surface-variant, mb-4
    → Number: Bebas Neue 64px, color varies (see below)
    → Counter animation: counts up on scroll
    → Hover: number scales 1.05x
    
  Stat 1: "BRIDGES INSPECTED MANUALLY / YEAR" → 6,00,000+ (color: error #ba1a1a)
  Stat 2: "SHOW HIDDEN STRUCTURAL DAMAGE"     → 42% (color: primary #a63b00)
  Stat 3: "ANNUAL INSPECTION COST IN INDIA"   → ₹8,000 CR (color: secondary-container #0056fd)

TELEMETRY CARDS STACK (3 cards, full-width, stacked vertically):
  Animation: scroll-reveal with stagger (see Global #8)
  
  Card 1 — "MISSION CRITICAL: THE PROBLEM" (light bg)
    bg: surface, border-2 on-surface, shadow 4px 4px 0 #191c1d
    Top-right accent: 48x48px bg primary-container, border-l-2 border-b-2, icon: "warning" (Material Symbols)
    Label: "STRUCTURAL INTEGRITY THREAT"
    Body (Hanken Grotesk 18px on-surface-variant):
      "Manual bridge inspection is inherently dangerous, inefficient, and prone to human error. Current methods rely on subjective visual assessments requiring specialized climbing gear — putting workers at risk while delivering inconsistent data. India has over 1,72,000 bridges on National Highways alone. More than 2,500 are over 100 years old and structurally deficient."
    Progress bar: 85% full, bg secondary-container, label "RISK LEVEL: HIGH"

  Card 2 — "DIAGNOSTICS: FAILURE MODES" (dark bg)
    bg: inverse-surface (#2e3132), border-2 on-surface, shadow 4px 4px 0 #191c1d  
    Top-right accent: 48x48px bg secondary-container, icon: "bug_report"
    Label (secondary-fixed-dim color): "ROOT CAUSE ANALYSIS"
    Body (secondary-fixed color, Hanken Grotesk):
      "These outdated practices fail to detect internal micro-fractures and structural fatigue early enough — hairline cracks under 0.1mm wide that propagate into catastrophic failures. High-profile collapses: Morbi Bridge 2022 (135 lives lost), Majerhat Bridge Kolkata 2018, Mahad Bridge 2016. Each traced to exactly the same gap: inspection systems that did not catch what was always there."
    Progress bar: partial, bg primary, pulsing, label "DETECTION ACCURACY: INADEQUATE"

  Card 3 — "SOLUTION DEPLOYED: BMS" (light bg)
    bg: surface, border-2 on-surface, shadow 4px 4px 0 #191c1d
    Top-right accent: 48x48px bg primary, border-l-2 border-b-2, icon: "security"
    Label: "SYSTEM RESPONSE"
    Body:
      "The Bridge Monitoring System deploys an autonomous, AI-powered robot that climbs bridge surfaces using reverse thrust adhesion. YOLOv8m AI detects cracks with 80% accuracy, measures their dimensions, and classifies severity. Zero human entry into danger zones. Real-time ESP32 wireless alerts. Total build cost: ₹15,000."
    Status indicator: blinking green dot + "SOLUTION_ONLINE"
```

---

### SECTION 4 — SYSTEMS / HOW IT WORKS (6-STEP PROCESS)

```
ID: #systems
bg: surface-container-low (#f3f4f5)
border-top: 2px on-surface
border-bottom: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "02" behind content

HEADER:
  "HOW " + "BMS OPERATES" (BMS OPERATES in primary-container)
  Subtext: "SIX-PHASE AUTONOMOUS INSPECTION SEQUENCE"

PROCESS CARDS (6 cards in 2 rows of 3):
  Grid: 3 columns, 24px gap
  Animation: stagger reveal on scroll (see Global #15)

  Each card style:
    bg: surface (#f8f9fa)
    border: 2px solid on-surface
    shadow: 4px 4px 0 #191c1d
    padding: 32px
    hover: translate(-4px,-4px), shadow 8px 8px 0 #191c1d
    
    Top-right corner: step number in Bebas Neue 14px, JetBrains Mono style
    Icon: Material Symbols, 40px, in 48x48 accent square, top-left
    Title: Bebas Neue 32px, on-surface, UPPERCASE
    Body: Hanken Grotesk 16px, on-surface-variant

  CARD 1 — STEP 01: DEPLOY
    Icon: "rocket_launch" (orange accent square)
    Title: "DEPLOY"
    Body: "Robot placed at bridge entry point. Operator positions via dual joystick (ESP32). System runs self-diagnostics — motor check, camera feed, AI model load — before engaging traversal mode."

  CARD 2 — STEP 02: ADHERE
    Icon: "magnet" (blue accent square)
    Title: "ADHERE"
    Body: "2200KV BLDC motor spins propeller to generate downward reverse thrust. Robot presses firmly against bridge surface — concrete deck, steel pillar, or overhead underside. Material-agnostic adhesion."

  CARD 3 — STEP 03: TRAVERSE
    Icon: "route" (orange accent square)
    Title: "TRAVERSE"
    Body: "Four N20 motors drive silicon-tyre wheels across the bridge surface. Robot navigates autonomously during inspection, maintaining adhesion via continuous BLDC thrust while moving."

  CARD 4 — STEP 04: CAPTURE
    Icon: "camera" (blue accent square)
    Title: "CAPTURE"
    Body: "Onboard high-resolution camera continuously captures surface images during traversal. Raw frames are streamed directly to the onboard ESP32 AI processing unit in real time."

  CARD 5 — STEP 05: ANALYSE
    Icon: "psychology" (orange accent square)
    Title: "ANALYSE"
    Body: "YOLOv8m AI model runs inference on each captured frame. Cracks are detected, their length and breadth measured in millimetres, and severity classified: IGNORABLE / NORMAL / DANGER."

  CARD 6 — STEP 06: ALERT
    Icon: "notifications_active" (primary bg accent square — stands out)
    Title: "ALERT + REPORT"
    Body: "Danger-class cracks trigger instant wireless alert to operator via ESP32 Unit-02. Full inspection report — coordinates, dimensions, severity, frame references — compiled automatically."

CONNECTING PROCESS LINE (desktop only):
  Thin dashed line connecting center of all 6 cards in Z-pattern
  Color: primary-container/40%, 1px dashed
  Animate: scaleX 0→1 on scroll (left to right), duration 1.5s
```

---

### SECTION 5 — DIAGNOSTICS / AI FEATURE

```
ID: #diagnostics
bg: on-surface (#191c1d) — FULL DARK SECTION
border-top: 4px solid primary-container (#ff5f00)
padding: 96px 64px

SECTION NUMBER WATERMARK: "03" — text-stroke rgba(255,255,255,0.04)

HEADER (light text on dark):
  Label: JetBrains Mono, color primary-container, "NEURAL NETWORK MODULE // CRACK DETECTION AI"
  Title: Bebas Neue 64px, color surface (white), UPPERCASE
    "YOLOV8M " + "INTELLIGENCE" (INTELLIGENCE in primary-container)
  Subtext: Hanken Grotesk, color secondary-fixed-dim

LAYOUT: 2-column grid (1fr 1fr), 80px gap, align-items center

LEFT COLUMN — Content:
  [ACCURACY CALLOUT]
  Large display: "80" in Bebas Neue 120px, color primary-container
  Unit: "%" in Bebas Neue 64px, color primary (#a63b00)
  Label: JetBrains Mono 12px, secondary-fixed-dim, "CRACK DETECTION ACCURACY"
  
  [DESCRIPTION]
  Hanken Grotesk 18px, secondary-fixed:
    "Our YOLOv8m medium model processes live camera frames to detect surface cracks, measure their exact length and breadth in millimetres, and classify each detection into three severity tiers. Built during the bootcamp for ₹15,000 — rivalling commercial systems costing lakhs."
  
  [SEVERITY TIERS — 3 horizontal tags]
  Tag 1: "IGNORABLE" — border secondary-container, text secondary-fixed-dim
  Tag 2: "NORMAL ●"  — border primary, text primary-fixed, dot pulsing amber
  Tag 3: "⚠ DANGER"  — border error, text: #FF6B6B, pulsing red dot
  All tags: JetBrains Mono 12px, border-2, px-4 py-2
  
  [FUTURE ROADMAP BOX]
  border: 1px solid rgba(255,255,255,0.08)
  bg: rgba(255,255,255,0.03)
  padding: 16px 20px
  Label: JetBrains Mono "ROADMAP_v2.0 // FUTURE DETECTION CLASSES"
  Items: Hanken Grotesk, secondary-fixed-dim:
    "→ Algae growth detection"
    "→ Loose / missing bolt identification"
    "→ Rust and surface corrosion mapping"
    "→ GPS location tagging of anomalies"
    "→ 3D surface depth mapping via LiDAR"

RIGHT COLUMN — Terminal Window:
  [TERMINAL SHELL — see Global Animation #10 for full animation spec]
  
  Terminal container: bg #080812, border-radius: 0 (square), border: 1px rgba(255,255,255,0.05)
  shadow: 0 40px 80px rgba(0,0,0,0.5)
  
  Terminal title bar:
    bg: #12122A
    border-bottom: 1px rgba(255,255,255,0.05)
    3 dots: red #FF5F57, amber #FFBD2E, green #28C840
    Title: JetBrains Mono 12px, rgba(255,255,255,0.3) — "bms-ai v1.0 // yolov8m"
  
  Terminal body:
    padding: 26px 28px
    Font: JetBrains Mono 13px
    Line-height: 2
    min-height: 380px
    Animation: terminal typewriter on scroll (see Global #10)
    
  After full sequence plays: 8s pause then restart

BOTTOM — 3 Feature Callouts (full-width, 3 cols):
  Style: border-t 2px on primary-container, mt-80, pt-60
  
  Callout 1: Icon "straighten" + "MEASURES DIMENSIONS" + "Precise width & length in mm"
  Callout 2: Icon "layers" + "3-TIER CLASSIFICATION" + "Ignorable · Normal · Danger"  
  Callout 3: Icon "wifi" + "REAL-TIME ALERTS" + "Instant ESP32 wireless notification"
  
  Each: border-right-2 on-surface (last none), padding 32px, centered text, light theme
```

---

### SECTION 6 — ROBOT SYSTEMS (SPECS + HARDWARE)

```
ID: #systems-specs (or append to #systems)
bg: surface
border-top: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "04"

HEADER:
  "THE " + "HARDWARE" (HARDWARE in primary-container)
  Subtext: "COMPONENT MANIFEST // KINETIC ENGINEERING SPEC"

TABBED INTERFACE:
  Tab style: Bebas Neue 32px, UPPERCASE, border-2 on-surface, border-r-2 on-surface
  Active tab: bg primary (#a63b00), text on-primary (white)
  bg: surface-container-low, border-2 on-surface, shadow 8px 8px 0 #191c1d

  TAB 1: "CORE SPECS" | TAB 2: "BILL OF MATERIALS" | TAB 3: "SENSOR ROADMAP"

  --- TAB 1 CONTENT: CORE SPECS ---
  4 spec cards stacked vertically:
  
    Spec Card 1:
      Icon: "settings_motion" (primary color)
      Title: "LOCOMOTION"
      Detail: "4× N20 High-Torque DC Motors | Silicon Rubber Tyres | Quad-Wheel Drive | Controlled via L298N Motor Driver"

    Spec Card 2:
      Icon: "wind_power" (secondary-container color)
      Title: "ADHESION SYSTEM"
      Detail: "Reverse Thrust Mechanism | BLDC Motor 2200KV | Simonk ESC 30A | Propeller generates continuous downward pressing force | Works on any surface material"

    Spec Card 3:
      Icon: "memory" (primary-container color)
      Title: "CONTROLLER"
      Detail: "Dual ESP32 Dev Boards | Unit-01: Onboard robot (motor + camera + AI) | Unit-02: Operator end (alerts + joystick relay) | Wireless range: up to 100m open field"

    Spec Card 4:
      Icon: "smart_toy" (on-surface color)
      Title: "AI SYSTEM"
      Detail: "YOLOv8m (medium) Neural Network | 80% crack detection accuracy | Detects + measures length & breadth | Classifies: Ignorable / Normal / Danger | Edge inference on ESP32 + camera"

  Each card: bg surface, border-2 on-surface, p-24, hover:translate-y(-4px), flex row (icon left, text right)

  --- TAB 2 CONTENT: BILL OF MATERIALS ---
  Table with brutalist style:
  Headers: JetBrains Mono UPPERCASE, bg on-surface, text surface
  Borders: 1px on-surface on all cells
  Alternating rows: surface / surface-container-low
  
  | # | COMPONENT           | QTY | SPEC                              | COST (₹) |
  |---|---------------------|-----|-----------------------------------|----------|
  | 1 | Motor Driver L298N  |  1  | Dual H-bridge, drive motors       |  150     |
  | 2 | N20 DC Motor        |  4  | 12V high-torque                   |  400     |
  | 3 | ESP32 Dev Board     |  2  | Dual-unit control system          |  600     |
  | 4 | Joystick Module     |  2  | Dual-axis analog override         |  100     |
  | 5 | BLDC Motor 2200KV   |  1  | Reverse thrust adhesion           | 1,500    |
  | 6 | Simonk ESC 30A      |  1  | BLDC speed controller             |  800     |
  | 7 | Chassis (custom)    |  1  | 3D printed + aluminium frame      | 2,500    |
  | 8 | Silicon Tyres       |  4  | High-grip surface traction        |  600     |
  | 9 | Toggle Switch       |  2  | Main + BLDC circuit control       |   50     |
  |10 | Camera Module       |  1  | AI input, high-resolution         | 1,800    |
  |11 | LiPo Battery 3S     |  1  | 11.1V main power supply           | 2,500    |
  |12 | Propeller           |  1  | Matched to 2200KV BLDC            |  300     |
  |13 | PCB + Wiring        |  —  | Connectors, jumpers, shrink       |  600     |
  |14 | PLA Filament        |  —  | 3D printed structural parts       |  900     |
  |15 | Misc Hardware       |  —  | Screws, standoffs, foam, zip ties |  700     |
  |   |                     |     | ━━ TOTAL BUILD COST ━━           |₹15,000   |

  Total row: bg primary-container, text on-primary (white), Bebas Neue

  --- TAB 3 CONTENT: SENSOR ROADMAP ---
  Two columns: "CURRENT SENSORS" | "FUTURE SENSORS"
  Divider: 2px dashed on-surface
  
  Current (left, bright):
    ✓ Camera Module — AI crack detection input, 1080p live feed
    
  Future (right, dimmed, labeled "ROADMAP v2.0"):
    → GPS — Geographic location tagging of anomalies
    → IMU — Orientation, tilt, vibration monitoring
    → Thermal Camera — Subsurface heat anomaly detection
    → Mini LiDAR / 3D Cam — Depth mapping + 3D surface profile
    
  Each sensor: icon + name + description line, JetBrains Mono labels
```

---

### SECTION 7 — LIVE DIAGNOSTICS DASHBOARD

```
ID: #dashboard
bg: surface-container-low
border-top: 2px on-surface
padding: 96px 64px

HEADER:
  "LIVE " + "DIAGNOSTICS" (DIAGNOSTICS in secondary-container blue)
  Subtext: "REAL-TIME STRUCTURAL INTELLIGENCE INTERFACE"

DASHBOARD MOCKUP (inner container):
  bg: surface, border-2 on-surface, shadow 8px 8px 0 #191c1d
  max-width: 900px, centered
  padding: 40px

  Dashboard Title Bar:
    Left: "BMS_DASHBOARD // UNIT-01"  JetBrains Mono 12px
    Right: Blinking green dot + "LIVE" + timestamp "12:47:33"
    border-bottom: 2px on-surface, pb-6, mb-6

  4 Metric Cards (2×2 grid):
    Each: border-2 on-surface, p-5
    
    Card 1: "CRACKS DETECTED"
      Number: Bebas Neue 48px, error color (#ba1a1a) → "7"
      Delta: "+2 THIS RUN", JetBrains Mono 12px, error
    
    Card 2: "AVG CRACK WIDTH"
      Number: Bebas Neue 48px, primary (#a63b00) → "2.4 mm"
      Delta: "LAST SCAN: 3.1 mm", amber color
    
    Card 3: "INSPECTION COVERAGE"
      Number: Bebas Neue 48px, on-surface → "68%"
      Progress bar below: 68% filled, secondary-container
      Delta: "SECTION B-7 COMPLETE"
    
    Card 4: "AI CONFIDENCE"
      Number: Bebas Neue 48px, secondary-container → "80%"
      Delta: "YOLOV8M ACTIVE", green dot
  
  Waveform Visualizer:
    Label: JetBrains Mono "STRUCTURAL VIBRATION SIGNAL // PILLAR B-7"
    20 vertical bars, height animated
    Colors: gradient primary-container → secondary-container
    Animation: bars pulse at different heights, 1.8s ease-in-out infinite
    Each bar: staggered delay (0.09s × bar-index)
    border: 2px on-surface around container
  
  Alert Box (red-accented):
    border-2: error (#ba1a1a), bg: error-container (#ffdad6)
    Icon: "warning" Material Symbol, error color
    Text: JetBrains Mono UPPERCASE
      "⚠ DANGER CRACK DETECTED // PILLAR B-7"
      "WIDTH: 3.1MM | LENGTH: 14.2MM | SEVERITY: DANGER"
      "ACTION: IMMEDIATE INSPECTION REQUIRED"
    Blink animation: opacity alternates 1.0 ↔ 0.4 every 1.2s (on alert dot only)
    
ANIMATION: Entire dashboard slides up (translateY 60px → 0, opacity 0→1) on scroll entry
```

---

### SECTION 8 — SDG IMPACT

```
ID: #impact
bg: surface
border-top: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "05"

HEADER:
  "MISSION " + "IMPACT" (IMPACT in secondary-container blue)
  Subtext: "UN SUSTAINABLE DEVELOPMENT GOAL ALIGNMENT // TEAM CHANDRA SHEKHAR"

IMPACT STATS (horizontal bar, 4 cols):
  Each stat: border-right-2 on-surface (last none), centered
  
  Stat 1: "1,72,000+" Bebas Neue 64px primary-container
         Label: "BRIDGES ON INDIAN NATIONAL HIGHWAYS"
  Stat 2: "~70%"      Bebas Neue 64px secondary-container  
         Label: "COST REDUCTION VS MANUAL INSPECTION"
  Stat 3: "0"         Bebas Neue 64px on-surface
         Label: "HUMAN INSPECTORS IN DANGER ZONES"
  Stat 4: "80%"       Bebas Neue 64px primary
         Label: "AI DETECTION ACCURACY ACHIEVED"
  
  Counter animation on scroll

IMPACT STATEMENT (full-width callout box):
  border-l: 4px primary-container, pl-8, mb-80
  Text (Hanken Grotesk 18px on-surface-variant):
    "At ₹15,000 per unit, the Bridge Monitoring System offers a path to deploying fleet-scale inspection robots across national and state highways — dramatically increasing inspection frequency, accuracy, and inspector safety without requiring imported hardware or million-rupee procurement budgets."

SDG CARDS (4 cards, stacked vertically):
  Each: border-2 on-surface, bg surface, grid 2-col (color chip | content)
  Left chip: 60px wide, full-height, bg = SDG color, text = SDG number Bebas Neue 24px white
  Right: SDG name Bebas Neue 32px on-surface, description Hanken Grotesk 16px on-surface-variant
  Hover: translate-y(-4px), shadow 4px 4px 0 (sdg-color)
  
  SDG 9:  color #E5243D → "INDUSTRY, INNOVATION & INFRASTRUCTURE"
          "BMS introduces affordable AI-driven technology to bridge infrastructure monitoring — modernising a sector dependent on manual processes for over a century."
  
  SDG 11: color #F99D26 → "SUSTAINABLE CITIES & COMMUNITIES"
          "Safe bridges are the backbone of urban and rural connectivity. BMS enables continuous structural monitoring protecting communities from infrastructure failure."
  
  SDG 3:  color #4CAF50 → "GOOD HEALTH & WELL-BEING"
          "By removing human inspectors from hazardous bridge environments, BMS directly reduces occupational injury and death risk in one of India's most dangerous work categories."
  
  SDG 17: color #19486A → "PARTNERSHIPS FOR THE GOALS"
          "Released under MIT License. Any school, university, or government body can build on and deploy BMS freely — embodying the spirit of multi-stakeholder technology partnerships."
  
Animation: cards slide in from left (translateX -60px → 0) with stagger 0.2s each
```

---

### SECTION 9 — TEAM

```
ID: #team
bg: surface-container-low
border-top: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "06"

HEADER:
  "TEAM " + "CHANDRA SHEKHAR" (CHANDRA SHEKHAR in primary-container)
  Subtext: JetBrains Mono "CM SHRI SCHOOL // ROBOTICS BOOTCAMP TECH 4 FUTURE 2026"
  
  Below header: full-width horizontal divider 2px dashed on-surface

TEAM MEMBER CARDS (5 cards, grid: 5 columns desktop / 2 columns tablet / 1 mobile):
  Each card:
    bg: surface, border-2 on-surface, shadow 4px 4px 0 #191c1d
    padding: 32px 24px
    text-align: center
    hover: translate(-4px,-4px), shadow 8px 8px 0 #a63b00
    transition: all 0.2s ease
    
    [PHOTO/AVATAR AREA]:
      If user provided photo: Display in 80×80px square (not circle!), border-2 on-surface, object-fit cover
      If no photo: 80×80 square, bg inverse-surface, text initials in Bebas Neue 28px secondary-fixed
      Top-right corner accent: 8px L-shape, border-t-2 border-r-2, primary-container color
    
    [NAME]: Bebas Neue 28px on-surface, mt-4
    [ROLE BADGE]: JetBrains Mono 10px, border-2 on-surface, px-3 py-1, UPPERCASE, inline-block, mt-2
      Color: active member → bg primary-container text on-primary (team leader)
              other members → bg surface text on-surface
    [DESCRIPTION]: Hanken Grotesk 14px on-surface-variant, mt-3, 2 lines max
    
    Scan line overlay on hover: sweep animation triggers on hover

  MEMBER 1 — RITIK RAJ
    Role badge: bg primary-container (#ff5f00) text white → "TEAM LEADER"
    Desc: "Project direction, system integration & competition strategy"
    
  MEMBER 2 — BHAVESH KAUSHIK
    Role badge: "HARDWARE LEAD"
    Desc: "Circuit design, component wiring, motor driver integration"
    
  MEMBER 3 — ANSH
    Role badge: "CAD & DOCUMENTATION"
    Desc: "3D models, chassis design, technical reports & diagrams"
    
  MEMBER 4 — MAYANK
    Role badge: "HARDWARE"
    Desc: "Mechanical assembly, chassis fabrication, component testing"
    
  MEMBER 5 — RAJESH
    Role badge: "HW · SW · RESEARCH"
    Desc: "Firmware coding, AI integration, sensor testing & research"

MENTORS ROW (below team, 2 cards side by side, max-width 700px centered):
  Label above: JetBrains Mono "MENTORS // GUIDANCE SYSTEM"
  
  Mentor Card 1: OM MAHADESHWAR
    bg: inverse-surface, border-2 on-surface
    Photo: square format (if provided) / initials "OM" on dark bg
    Title (Bebas Neue 32px surface): "OM MAHADESHWAR"
    Tag (JetBrains Mono primary-fixed): "PRIMARY MENTOR"
    Body (Hanken Grotesk secondary-fixed):
      If user provided quote: display it in italics
      Default: "The Bridge Monitoring System represents the kind of engineering thinking we hope to inspire — real problems, real solutions, real cost constraints."
    
  Mentor Card 2: DEVENDRA PAWAR
    bg: surface, border-2 on-surface
    Photo: (if provided) / initials "DP"
    Title (Bebas Neue 32px on-surface): "DEVENDRA PAWAR"
    Tag (JetBrains Mono primary): "CO-MENTOR"
    Body (Hanken Grotesk on-surface-variant):
      "Technical advisor supporting hardware development and system validation throughout the bootcamp."

Animation: all cards stagger-reveal (0.15s each) on scroll
```

---

### SECTION 10 — BLOG / ENGINEERING JOURNAL

```
ID: #journal
bg: surface
border-top: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "07"

HEADER:
  "ENGINEERING " + "JOURNAL" (JOURNAL in primary-container)
  Subtext: "BUILD LOG // TEAM CHANDRA SHEKHAR FIELD NOTES"

5 BLOG CARDS (stacked vertically, full-width):
  Each card:
    bg: surface, border-2 on-surface, shadow 4px 4px 0 #191c1d
    padding: 32px 40px
    hover: translate(-4px,-4px), shadow 8px 8px 0 #a63b00
    grid: 2 columns (meta left, content right) on desktop / stacked on mobile
    
    Left column (meta):
      Date: JetBrains Mono 12px, on-surface-variant
      Author: Bebas Neue 24px, on-surface
      "READ →" link: JetBrains Mono 12px, primary, underline
    
    Right column (content):
      Title: Bebas Neue 40px, on-surface, line-height 1.1
      Excerpt: Hanken Grotesk 16px, on-surface-variant
    
    Right edge: colored accent strip 4px wide, full-height, bg primary-container

  BLOG POST 1:
    Date: "WEEK 1, DAY 2 // 2026"
    Author: "RITIK RAJ"
    Title: "THE IDEA THAT STARTED EVERYTHING — WHY WE CHOSE BRIDGE INSPECTION"
    Excerpt: "When our bootcamp mentors asked us to identify a real-world infrastructure problem, we kept coming back to bridges. India has lakhs of them, most inspected manually, and the Morbi collapse was still fresh in everyone's memory. That first whiteboard session — where Bhavesh sketched the reverse thrust idea and Rajesh pulled up YOLOv8 benchmarks on his phone — that was the moment BMS was born."

  BLOG POST 2:
    Date: "WEEK 1, DAY 5 // 2026"
    Author: "BHAVESH KAUSHIK"
    Title: "COMPONENT HUNTING ON ₹15,000 — EVERY RUPEE COUNTS"
    Excerpt: "We had exactly ₹15,000 and a list that cost ₹23,000. The next two days were a masterclass in engineering trade-offs. Dropped the Raspberry Pi for dual ESP32 — saving ₹2,800. Sourced the BLDC locally. Ansh redesigned the chassis in CAD at 11pm. By end of Week 1, our BOM was ₹14,850."

  BLOG POST 3:
    Date: "WEEK 2, DAY 3 // 2026"
    Author: "MAYANK"
    Title: "THE REVERSE THRUST PROBLEM — WHY THE ROBOT KEPT FALLING OFF"
    Excerpt: "Test 1 of the reverse thrust system failed spectacularly. The robot clung for 4 seconds then dropped. Three propeller pitches and two mounting angles later, we found the combination: 45-degree rearward tilt, 5-inch 3-blade prop. By Day 4, it held vertical for 90 seconds. We screamed."

  BLOG POST 4:
    Date: "WEEK 2, DAY 6 // 2026"
    Author: "RAJESH"
    Title: "TEACHING THE ROBOT TO SEE — FIRST YOLOV8M TRAINING RUN"
    Excerpt: "Training started with 2,400 labelled crack images from ResearchGate. Epoch 1 loss: 1.42. By epoch 150, mAP@50 hit 0.74. We cracked concrete blocks with a hammer in the school courtyard and tested. 7 out of 9 cracks detected on first try. That felt like magic."

  BLOG POST 5:
    Date: "WEEK 3, DAY 2 // 2026"
    Author: "ANSH"
    Title: "48 HOURS BEFORE DEMO DAY — WIRING BMS v1.0 TOGETHER"
    Excerpt: "Robot could climb. Camera could stream. AI could detect. But nothing talked to each other cleanly. ESP32 dropped packets when BLDC was at full throttle (EMI). Added capacitor filter. Rerouted wiring. Rebuilt chassis plate in CAD at 11pm. By 2am — end-to-end for the first time. BMS v1.0."

Animation: cards slide in from right (translateX 60px → 0) with 0.15s stagger
```

---

### SECTION 11 — RESEARCH

```
ID: #research (part of #resources)
bg: surface-container-low
border-top: 2px on-surface
padding: 96px 64px

HEADER:
  "RESEARCH " + "BASIS" (BASIS in secondary-container blue)
  Subtext: "SCIENTIFIC FOUNDATION // ENGINEERING REFERENCES"

3-COLUMN RESEARCH CARDS:
  Each: border-2 on-surface, bg surface, shadow 4px 4px 0 #191c1d, p-32

  Card 1: "BRIDGE STRUCTURAL FAILURE"
    Icon: "architecture" (primary)
    Body: "Concrete bridges deteriorate through carbonation-induced corrosion, freeze-thaw cycling, overloading, and shrinkage. Most dangerous: transverse flexural cracks forming perpendicular to main reinforcement, indicating tensile failure — the earliest visible indicator of internal structural compromise."

  Card 2: "YOLOV8M CRACK DETECTION"
    Icon: "psychology" (secondary-container)
    Body: "Classical detection used edge algorithms (Canny, Sobel). YOLOv8m performs single-pass object detection with bounding box regression — real-time inference on embedded hardware. Our model distinguishes cracks from shadows, water stains, and construction joints at 80% accuracy."

  Card 3: "REVERSE THRUST ADHESION"
    Icon: "wind_power" (primary-container)
    Body: "Thrust-based adhesion — using a propeller to generate perpendicular pressing force — offers material-agnostic climbing capability. Validated in aerospace inspection robotics. BLDC 2200KV generates sufficient downward thrust to overcome the robot's weight on steep inclines."

REFERENCES LIST:
  heading: Bebas Neue 32px "REFERENCES // CITATIONS"
  border-top: 2px dashed on-surface, mt-24, pt-24
  
  Style: each reference has number box (border-2, bg primary-container, text white, Bebas Neue) + text content
  
  [01] "ASCE Infrastructure Report Card 2021 — asce.org/reportcard — Bridge infrastructure deficiency analysis"
  [02] "Ultralytics YOLOv8 Documentation — docs.ultralytics.com — Model architecture, training, deployment"
  [03] "IRC:SP:35 — Guidelines for Inspection and Maintenance of Bridges — Indian Roads Congress"
  [04] "Automated Bridge Inspection Using Computer Vision — ResearchGate — CNN architectures for crack detection"
  [05] "National Academy of Sciences: Bridge Safety, Assurance, and Rehabilitation — nationalacademies.org"
  [06] "Morbi Bridge Collapse Investigation Report 2022 — Government of Gujarat — Structural failure case study"
```

---

### SECTION 12 — FAQ

```
ID: #faq
bg: surface
border-top: 2px on-surface
padding: 96px 64px

HEADER:
  "FREQUENTLY " + "ASKED" + " QUESTIONS" (ASKED in primary-container)
  Subtext: "SYSTEM DOCUMENTATION // FIELD QUERIES"

ACCORDION FAQ (10 items):
  Container: border-2 on-surface, shadow 8px 8px 0 #191c1d
  Each item: border-bottom-2 on-surface (last: none)
  
  Question header:
    bg: surface, hover: bg surface-container-low
    padding: 24px 32px
    Bebas Neue 28px on-surface (question text)
    Right: chevron icon, rotates 0→180deg when open
    cursor: pointer
  
  Answer body (collapsed by default):
    bg: surface-container-low, border-top-2 on-surface
    padding: 24px 32px
    Hanken Grotesk 16px on-surface-variant
    Animation: max-height 0 → auto, 0.4s ease-out
    Only one open at a time
  
  Q1: "WHAT DOES THE BRIDGE MONITORING SYSTEM DO?"
  A: "BMS is an autonomous robotic platform that climbs bridge surfaces — decks, pillars, and undersides — using reverse thrust adhesion. It captures live camera footage processed by an onboard YOLOv8m AI model to detect surface cracks, measure dimensions (width + length in mm), and classify severity as Ignorable, Normal, or Danger. Critical detections are wirelessly transmitted to the operator via ESP32 in real time."

  Q2: "HOW DOES THE ROBOT STICK TO BRIDGE SURFACES WITHOUT MAGNETS?"
  A: "The robot uses a reverse thrust mechanism — a 2200KV BLDC motor spins a propeller to generate a downward pressing force perpendicular to the bridge surface. This approach is material-agnostic: it works on concrete, steel, and composite surfaces regardless of whether the material is magnetic."

  Q3: "HOW ACCURATE IS THE AI CRACK DETECTION?"
  A: "The YOLOv8m model achieves 80% detection accuracy. The model not only detects the presence of cracks but measures their length and breadth in real-world dimensions (calibrated from camera field-of-view) and classifies severity into three categories: Ignorable (small surface crazing), Normal (monitor and schedule repair), and Danger (immediate intervention required)."

  Q4: "IS THE ROBOT FULLY AUTONOMOUS OR DOES IT NEED AN OPERATOR?"
  A: "The robot is designed for autonomous traversal — it navigates the bridge surface, captures images, and processes AI detections independently. An initial deployment phase allows the operator to use dual joystick controllers (connected via ESP32) for positioning. Once engaged, BMS operates without further input unless the operator overrides."

  Q5: "WHAT SENSORS DOES IT USE NOW AND IN THE FUTURE?"
  A: "Current: one high-resolution onboard camera (AI crack detection input). Future roadmap: GPS (location tagging anomalies), IMU (orientation and vibration monitoring), Thermal camera (subsurface heat anomaly detection), Mini LiDAR or 3D camera (depth mapping and 3D surface profiling)."

  Q6: "WHAT IS THE TOTAL BUILD COST?"
  A: "The complete Bridge Monitoring System was built for ₹15,000. This covers all hardware — motors, driver, dual ESP32, BLDC, ESC, chassis, silicon tyres, camera, LiPo battery, propeller, wiring, and 3D-printed parts. Approximately 95% cheaper than commercial robotic inspection systems costing ₹3,00,000–₹15,00,000 per unit."

  Q7: "WHAT DAMAGE TYPES WILL IT DETECT IN THE FUTURE?"
  A: "Current: surface structural cracks. Planned AI roadmap: algae growth detection, loose/missing bolt identification, rust and surface corrosion mapping, general surface spalling. Each represents a distinct structural health signal for comprehensive bridge condition reporting."

  Q8: "CAN IT WORK ON ANY BRIDGE TYPE?"
  A: "Yes. The reverse thrust mechanism is material-agnostic and surface-angle-agnostic. The robot traverses concrete, steel, and composite bridges — decks, pillars, and undersides. As long as the surface provides grip for silicon tyres within the thrust range of the BLDC system, BMS can operate on it."

  Q9: "IS THE PROJECT OPEN SOURCE?"
  A: "Yes. The Bridge Monitoring System is released under the MIT License — one of the most permissive open-source licenses available. Anyone — students, universities, government bodies, or NGOs — can access CAD files, firmware code, AI model weights, and documentation, and use, modify, or redistribute freely."

  Q10: "HOW IS INSPECTION DATA DELIVERED TO THE OPERATOR?"
  A: "Real-time wireless transmission via dual ESP32 (onboard robot unit + operator receiver unit). AI detection results — crack location, bounding box dimensions, severity classification — are sent with under 20ms latency at up to 100m range. Danger-class detections trigger immediate alerts. All events are logged and compiled into a structured inspection report."
```

---

### SECTION 13 — DOWNLOADS / RESOURCES

```
ID: #resources
bg: surface-container-low
border-top: 2px on-surface
padding: 96px 64px

SECTION NUMBER WATERMARK: "08"

HEADER:
  "OPEN " + "SOURCE" (SOURCE in secondary-container)
  Subtext: "MIT LICENSE // ALL ASSETS FREE TO USE, MODIFY, DISTRIBUTE"

DOWNLOAD CARDS GRID (3 cols, 2 rows = 6 cards):
  Each card: border-2 on-surface, bg surface, shadow 4px 4px 0 #191c1d
  padding: 32px
  hover: translate(-4px,-4px), shadow 8px 8px 0 #191c1d
  
  Card structure:
    Top-right: 32×32 accent corner, bg varies, icon Material Symbol
    File type label: JetBrains Mono 10px, color varies
    Title: Bebas Neue 32px on-surface
    Description: Hanken Grotesk 14px on-surface-variant
    File size badge: border-2 on-surface, JetBrains Mono 10px (if provided)
    Download button: btn-brutal, bg on-surface text surface, "DOWNLOAD ↓"
      → If user provided link: enabled, links to file
      → If no link provided: disabled (bg surface-container-high, text on-surface-variant, "COMING SOON")

  Card 1: "CAD FILES"
    Icon: "architecture" (primary accent)
    Desc: "3D assembly files — robot chassis, mounts, structural parts"
    User input: CAD files link (ask prompt #11)
    
  Card 2: "STL FILES"
    Icon: "view_in_ar" (secondary-container accent)
    Desc: "3D printable parts pre-oriented for FDM printing (PLA recommended)"
    User input: same CAD link or separate upload
    
  Card 3: "FIRMWARE / CODE"
    Icon: "code" (primary-container accent)
    Desc: "Arduino C++ / Python firmware. ESP32 dual-unit control system."
    User input: GitHub link (ask prompt #9)
    
  Card 4: "AI MODEL WEIGHTS"
    Icon: "psychology" (inverse-surface accent)
    Desc: "YOLOv8m trained weights (.pt file). Dataset info included."
    User input: download link or skip
    
  Card 5: "PROJECT REPORT"
    Icon: "description" (primary accent)
    Desc: "Full technical report — design decisions, testing results, future work"
    User input: PDF link (ask prompt #13)
    
  Card 6: "DEMO VIDEO"
    Icon: "videocam" (secondary-container accent)
    Desc: "Full demonstration of BMS in action — traversal, detection, alerting"
    User input: YouTube URL (ask prompt #10)

GITHUB CARD (full-width, below grid):
  bg: inverse-surface, border-2 on-surface, shadow 8px 8px 0 #a63b00
  padding: 40px
  grid: 2 col (text left, button right)
  Icon: GitHub SVG logo, surface color
  Title: Bebas Neue 40px surface "TEAM CHANDRA SHEKHAR / BMS"
  Sub: JetBrains Mono secondary-fixed "MIT LICENSE // OPEN SOURCE"
  Desc: Hanken Grotesk secondary-fixed "All code, CAD, AI weights, and documentation in one repository"
  Button: btn-brutal, bg secondary-container, text on-primary "VIEW ON GITHUB →"
    → Links to GitHub URL if provided, disabled if not
```

---

### SECTION 14 — JOURNEY / TIMELINE

```
ID: #journey
bg: surface
border-top: 2px on-surface
padding: 96px 64px

NOTE TO AI: If user provided timeline photos (prompt #15), display them alongside milestones.
If no photos: use animated skeleton placeholder with pulsing animation.

HEADER:
  "THE " + "JOURNEY" (JOURNEY in primary-container)
  Subtext: "BUILD LOG // CM SHRI SCHOOL → DEMO DAY"

IF USER PROVIDES PHOTOS: show photo gallery grid (3 cols, masonry style) below header
IF NO PHOTOS: skip photo section, show note card: "UPLOAD BUILD PHOTOS TO POPULATE THIS SECTION"

TIMELINE (vertical, centered axis line):
  Axis: 2px solid on-surface, runs full height of section
  
  Each milestone: alternates left/right of axis (desktop) / all right (mobile)
  Milestone card: border-2 on-surface, bg surface, shadow 4px 4px 0 #191c1d
    padding: 24px 32px, max-width: 400px
  Axis node: 12×12 square bg primary-container at axis, border-2 on-surface
  Connector: 24px horizontal line from node to card, 2px on-surface
  
  NOTE: Leave week labels as template blanks — user fills in dates
  
  [WEEK 1 PLACEHOLDER]
    Label: "WEEK 01 // [DATE]"
    Title: Bebas Neue 32px "CONCEPT & COMPONENT PLANNING"
    Body: "Research phase — bridge inspection problem definition, component selection, BOM creation, budget allocation of ₹15,000."
    Status tag: JetBrains Mono "PHASE: PLANNING" bg surface-container-high
  
  [WEEK 2 PLACEHOLDER]
    Label: "WEEK 02 // [DATE]"
    Title: "MECHANICAL BUILD + FIRST TESTS"
    Body: "Chassis fabrication, motor driver wiring, first reverse thrust adhesion test. Initial failures, 3 propeller configurations tested."
    Status tag: "PHASE: BUILD"
  
  [WEEK 3 PLACEHOLDER]
    Label: "WEEK 03 // [DATE]"
    Title: "AI INTEGRATION + SENSOR TESTING"
    Body: "YOLOv8m training run, crack detection dataset labeling, ESP32 wireless communication setup, camera calibration."
    Status tag: "PHASE: INTEGRATE"
  
  [WEEK 4 PLACEHOLDER]
    Label: "WEEK 04 // [DATE]"
    Title: "DEMO DAY — BMS v1.0 DEPLOYMENT"
    Body: "Final end-to-end test. Full autonomous traversal + AI detection + wireless alert working. Presented to mentors."
    Status tag: bg primary-container text on-primary "PHASE: COMPLETE ✓"

Animation: timeline line draws (scaleY 0→1) as user scrolls through section
Each milestone: alternates slide from left/right on scroll
```

---

### SECTION 15 — CONTACT

```
ID: #contact
bg: on-surface (#191c1d) — DARK
border-top: 4px solid primary-container (#ff5f00)
padding: 140px 64px
position: relative
overflow: hidden

BACKGROUND TEXTURE:
  CSS grid overlay: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px) + 90deg same
  background-size: 48px 48px

SECTION HEADER (centered):
  Label: JetBrains Mono, primary-container, "DEPLOYMENT CONSOLE // CONTACT INTERFACE"
  Title: Bebas Neue 80px, surface (white), UPPERCASE:
    "READY TO PROTECT"
    "YOUR INFRASTRUCTURE?"
  Subtitle: Hanken Grotesk 18px, secondary-fixed:
    "BMS is open source, affordable, and built for the real world. Whether you're a researcher, engineer, or school team — let's collaborate."
  
  Email link (below subtitle):
    "ritikra3333s@gmail.com"
    Style: JetBrains Mono 16px, primary-container, border-bottom-2 primary-container
    href: mailto:ritikra3333s@gmail.com

2 CTA BUTTONS (centered row):
  Button 1: "REQUEST DEMO" btn-brutal bg primary-container text on-primary shadow 4px 4px 0 #ffffff
  Button 2: "VIEW ON GITHUB" btn-brutal bg inverse-surface text secondary-fixed border-2 on-surface shadow 4px 4px 0 #0056fd
  Button 3: "DOWNLOAD REPORT" btn-brutal bg surface text on-surface (if report link provided)

CONTACT FORM (centered, max-width 600px):
  Container: bg rgba(255,255,255,0.04), border-2 rgba(255,255,255,0.1), mt-80, p-48
  
  Fields (each has label + input):
    Label: JetBrains Mono 10px, secondary-fixed, UPPERCASE, mb-2
    Input: bg rgba(255,255,255,0.05), border-2 rgba(255,255,255,0.15), text surface, p-3
           hover border-color: primary-container
           focus: border-color primary-container, outline none
    
    Field 1: "FULL NAME"        type: text
    Field 2: "EMAIL ADDRESS"    type: email
    Field 3: "ORGANIZATION"     type: text (school/company/institution)
    Field 4: "INQUIRY TYPE"     type: select
      Options: "GENERAL INQUIRY / COLLABORATION / DEMO REQUEST / RESEARCH / MEDIA"
    Field 5: "MESSAGE"          type: textarea, 5 rows
    
  Submit button: btn-brutal full-width, bg primary-container text on-primary
    Text: "TRANSMIT MESSAGE →"
    On submit: show success toast
      Toast: fixed bottom-right, bg primary-container, text on-primary
      Text: "MESSAGE RECEIVED // WE'LL RESPOND WITHIN 48 HOURS"
      border: 2px on-surface, shadow 4px 4px 0 #191c1d, JetBrains Mono
      Auto-dismiss after 4s, slide-in from right animation

PROJECT INFO STRIP (horizontal, below form):
  3 cols, border-top-2 rgba(255,255,255,0.08), pt-40, mt-80
  
  Col 1: "CM SHRI SCHOOL" + "Robotics Bootcamp Tech 4 Future 2026"
  Col 2: "MIT LICENSE" + "Open source — fork, build, deploy freely"
  Col 3: "ritikra3333s@gmail.com" + "Team Chandra Shekhar"
  
  Font: JetBrains Mono 12px, secondary-fixed, UPPERCASE
```

---

### SECTION 16 — FOOTER

```
bg: on-surface, border-top 4px primary
padding: 48px 64px

Layout: flex row space-between, align-center, wrap

Left:
  "TEAM_CHANDRA_SHEKHAR" — Bebas Neue 40px, surface (white)
  Below: JetBrains Mono 12px, secondary-fixed — "CM SHRI SCHOOL // BMS PROJECT // 2026"

Center: Footer links
  JetBrains Mono 12px UPPERCASE, secondary-fixed-dim, hover: primary-fixed
  Gap: 24px between links
  
  Links: "PRIVACY PROTOCOL" | "SERVICE TERMS" | "API DOCUMENTATION" | "HARDWARE SPECS"

Right:
  JetBrains Mono 12px, secondary-fixed
  "©2026 TEAM CHANDRA SHEKHAR // MIT LICENSE // KINETIC ENG DIVISION"

BACKGROUND WATERMARK (centered behind footer):
  "BMS" in Bebas Neue 20vw, opacity 5%, color surface, no pointer events
  Parallax: moves slightly on scroll (translateY at 0.2× scroll speed)
```

---

## PART E — PAGE-LEVEL TECHNICAL REQUIREMENTS

### Accessibility
```
- All interactive elements: visible focus ring (2px outline, primary-container color)
- Images: descriptive alt text (use technical descriptions: "top-down view of BMS robot chassis")
- prefers-reduced-motion: disable all animations except scroll-reveal and typewriter
  Fallback: set all elements to opacity:1, transform:none immediately
- Color contrast: all text meets WCAG AA minimum
- Keyboard navigation: full site navigable via Tab
```

### Performance
```
- Lazy load all images below the fold
- preload hero background image
- Intersection Observer for scroll animations (not scroll event listener for cards)
- requestAnimationFrame for scroll progress bar
- Debounce scroll events where multiple listeners needed
- Google Fonts loaded with display=swap
```

### Libraries to Load (CDN)
```html
<!-- Tailwind CSS (configured as per design system above) -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<!-- Material Symbols Outlined (icons) -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1" rel="stylesheet">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Hanken+Grotesk:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap" rel="stylesheet">

<!-- GSAP (for advanced animations, optional but recommended) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
```

### Meta Tags
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Bridge Monitoring System — Team Chandra Shekhar | AI Bridge Inspection Robot</title>
<meta name="description" content="Autonomous AI-powered robot inspecting bridges for structural damage using YOLOv8m. Built by Team Chandra Shekhar, CM Shri School, for ₹15,000. MIT Open Source.">
<meta property="og:title" content="Bridge Monitoring System — Team Chandra Shekhar">
<meta property="og:description" content="YOLOv8m crack detection · Reverse thrust adhesion · ₹15,000 build · MIT open source">
```

---

## PART F — ANIMATION CHECKLIST (ALL MUST IMPLEMENT)

```
[ ] 1. Running animated orange dotted lines (horizontal, top + bottom)
[ ] 2. Running animated blue dotted lines (vertical, left + right)
[ ] 3. Ghost grid background with parallax scroll
[ ] 4. Scroll progress bar (top, orange→blue gradient)
[ ] 5. Custom cursor (desktop, orange ring, grows on hover)
[ ] 6. Hero glitch reveal (headline on page load)
[ ] 7. Hero box slide-up (on page load, 0.6s)
[ ] 8. Circle zoom magnifier on hero background
[ ] 9. Scan line sweep on hero background
[ ] 10. Typewriter word cycle in hero
[ ] 11. Marquee ticker (continuous, pause on hover)
[ ] 12. Stat counter animation (count up on scroll)
[ ] 13. Telemetry cards scroll reveal (opacity + translateY, stagger)
[ ] 14. Tab switching with slide-up content animation
[ ] 15. Process cards stagger reveal (6 cards, 0.15s each)
[ ] 16. Terminal typewriter animation (AI section, auto-start on scroll)
[ ] 17. Terminal restart after 8s pause
[ ] 18. SDG cards slide from left with stagger
[ ] 19. Team cards stagger reveal
[ ] 20. Blog cards slide from right with stagger
[ ] 21. Timeline line draw animation (scaleY, scrub)
[ ] 22. FAQ accordion (expand/collapse with height animation, arrow rotate)
[ ] 23. Dashboard slide-up on scroll
[ ] 24. Waveform bars pulsing animation (continuous)
[ ] 25. Alert box dot blink animation
[ ] 26. Brutalist button hover (offset shadow grows)
[ ] 27. Deploy button pulse-subtle (continuous)
[ ] 28. Glitch effect on robot/hardware images
[ ] 29. Footer VOLT/BMS text parallax
[ ] 30. Section number watermarks behind content
[ ] 31. Card hover translate + shadow change
[ ] 32. Stat numbers scale on hover
[ ] 33. Contact form submit toast notification (slide from right)
[ ] 34. Nav transition (transparent → frosted glass on scroll)
[ ] 35. Mobile hamburger → X animation (3 bars morph)
```

---

## PART G — PLACEHOLDER FALLBACKS

```
When user has not provided an image:
  Team member photo → Initials in Bebas Neue, bg: inverse-surface, text: secondary-fixed
  Robot image → Ghost grid with "HARDWARE_IMAGE_PENDING" label + pulsing border
  Mentor photo → Same as team photo fallback

When user has not provided a link:
  Download buttons → bg: surface-container-high, text: on-surface-variant, "COMING SOON"
  GitHub button → Disabled state, "REPO_LINK_PENDING"
  Demo video → Black box with "VIDEO_PENDING // UPLOAD TO ENABLE", play icon

When user skips all → Build with all placeholder states, site still looks complete
```

---

## PART H — QUICK REFERENCE: ALL REAL CONTENT

```
PROJECT NAME:     Bridge Monitoring System (BMS)
TEAM NAME:        Team Chandra Shekhar
SCHOOL:           CM Shri School
COMPETITION:      Robotics Bootcamp Tech 4 Future 2026
BUDGET:           ₹15,000
LICENSE:          MIT Open Source
EMAIL:            ritikra3333s@gmail.com
AI MODEL:         YOLOv8m (medium)
AI ACCURACY:      80% crack detection
ADHESION:         Reverse Thrust (BLDC 2200KV + Propeller)
DRIVE:            4× N20 Motors + Silicon Tyres
CONTROLLER:       Dual ESP32
ESC:              Simonk 30A

TEAM:
  RITIK RAJ       — Team Leader
  BHAVESH KAUSHIK — Hardware Lead
  ANSH            — CAD & Documentation
  MAYANK          — Hardware
  RAJESH          — Hardware · Software · Research

MENTORS:
  OM MAHADESHWAR  — Primary Mentor
  DEVENDRA PAWAR  — Co-Mentor

SEVERITY LEVELS:  Ignorable / Normal / Danger
FUTURE AI:        Algae · Loose Bolts · Rust detection
FUTURE SENSORS:   GPS · IMU · Thermal · Mini LiDAR / 3D Cam
SDGS:             9 (Infrastructure) · 11 (Cities) · 3 (Health) · 17 (Partnerships)
```

---

*END OF SPECIFICATION — BRIDGE MONITORING SYSTEM // TEAM CHANDRA SHEKHAR*
*© 2026 Team Chandra Shekhar · CM Shri School · MIT License · ritikra3333s@gmail.com*
