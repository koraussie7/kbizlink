# DESIGN.md — KBizLink

> Vietnam business intelligence platform for Korean entrepreneurs, investors, and retirees.
> Data-driven decision tools, not a community forum.

---

## 1. Visual Theme & Atmosphere

| Attribute       | Value                                                              |
| --------------- | ------------------------------------------------------------------ |
| Mood            | Authoritative, trustworthy, data-rich — like Bloomberg meets Naver |
| Density         | Medium — generous whitespace on landing, dense on data pages       |
| Philosophy      | "Structured data over unstructured posts"                          |
| Light / Dark    | Light mode only (primary audience: 40-60s Korean business people)  |
| Imagery         | City photography, data visualizations, clean iconography           |
| Feel            | Professional consulting firm website, not a blog or community      |

### Design Guardrails
- The site must never look like a Korean 네이버 카페 or community forum
- Every page should feel like a **professional report** with interactive elements
- Data tables, comparison charts, and simulators are the visual centerpiece
- Cards are used for listings and content units, never decoratively
- No visual clutter: one purpose per section, one headline, one supporting sentence

---

## 2. Color Palette & Roles

### Primary Colors

| Name           | Hex       | RGB             | Role                                       |
| -------------- | --------- | --------------- | ------------------------------------------ |
| Deep Blue      | `#0052CC` | 0, 82, 204      | Primary brand, CTAs, active states, links  |
| Navy Ink       | `#1A1A2E` | 26, 26, 46       | Headlines, hero backgrounds, nav           |
| Action Red     | `#E63946` | 230, 57, 70      | Urgent CTAs, breaking news, revenue tags   |

### Neutral Colors

| Name           | Hex       | RGB             | Role                                       |
| -------------- | --------- | --------------- | ------------------------------------------ |
| Warm White     | `#FAFAF8` | 250, 250, 248    | Page background                            |
| Paper          | `#F8F7F4` | 248, 247, 244    | Card backgrounds, sidebar                  |
| Light Gray     | `#F0EFEC` | 240, 239, 236    | Table headers, hover states, dividers      |
| Border Gray    | `#D4D3CF` | 212, 211, 207    | Card borders, input borders                |
| Mid Gray       | `#999999` | 153, 153, 153    | Placeholder text, meta text                |
| Text Gray      | `#666666` | 102, 102, 102    | Body text, descriptions                    |

### Semantic Colors

| Name           | Hex       | RGB             | Role                                       |
| -------------- | --------- | --------------- | ------------------------------------------ |
| Success Green  | `#2D936C` | 45, 147, 108     | Positive change, verified badges, MVP tags |
| Warning Orange | `#F4A261` | 244, 162, 97     | Ratings, v2 tags, annotations              |
| Blue Light     | `#E8F0FE` | 232, 240, 254    | Result cards, info backgrounds             |
| Red Light      | `#FCE4EC` | 252, 228, 236    | Revenue tags, alert backgrounds            |
| Green Light    | `#E8F5E9` | 232, 245, 233    | AI badge, bot indicator backgrounds        |

### City Colors (consistent across all pages)

| City     | Color     | Hex       | Usage                      |
| -------- | --------- | --------- | -------------------------- |
| 호치민   | Orange    | `#FF9800` | City tag, card border      |
| 하노이   | Green     | `#4CAF50` | City tag, card border      |
| 다낭     | Blue      | `#2196F3` | City tag, card border      |
| 나트랑   | Pink      | `#E91E63` | City tag, card border      |
| 푸꾸옥   | Purple    | `#9C27B0` | City tag, card border      |

### CSS Variables

```css
:root {
  --color-primary: #0052CC;
  --color-ink: #1A1A2E;
  --color-action: #E63946;
  --color-bg: #FAFAF8;
  --color-paper: #F8F7F4;
  --color-gray-100: #F0EFEC;
  --color-gray-200: #D4D3CF;
  --color-gray-400: #999999;
  --color-gray-600: #666666;
  --color-success: #2D936C;
  --color-warning: #F4A261;
  --color-blue-light: #E8F0FE;
  --color-red-light: #FCE4EC;
  --color-green-light: #E8F5E9;
  --color-city-hcm: #FF9800;
  --color-city-hanoi: #4CAF50;
  --color-city-danang: #2196F3;
  --color-city-nhatrang: #E91E63;
  --color-city-phuquoc: #9C27B0;
}
```

---

## 3. Typography Rules

### Font Families

| Purpose        | Family                          | Fallback                  | Why                        |
| -------------- | ------------------------------- | ------------------------- | -------------------------- |
| Korean + 기본   | `Pretendard`                    | `Apple SD Gothic Neo, Malgun Gothic, sans-serif` | 토스/당근/카카오급 한국 현대 웹 표준 |
| English/Numbers| `Plus Jakarta Sans`             | `system-ui, sans-serif`   | 숫자 데이터에 무게감 있는 폰트 |
| Monospace      | `JetBrains Mono`                | `Menlo, Consolas, monospace` | 코드/기술 데이터용 |

**Pretendard 설치:**
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
```
또는 `@fontsource/pretendard` (pnpm add @fontsource/pretendard)

### Type Scale

| Element          | Size   | Weight | Line Height | Letter Spacing | Font            |
| ---------------- | ------ | ------ | ----------- | -------------- | --------------- |
| Hero H1          | 30px   | 800    | 1.3         | -0.5px         | Plus Jakarta Sans |
| Page H2          | 22px   | 800    | 1.3         | -0.3px         | Plus Jakarta Sans |
| Section H3       | 16px   | 700    | 1.4         | 0              | Pretendard    |
| Card Title H4    | 13px   | 700    | 1.4         | 0              | Pretendard    |
| Body             | 13px   | 400    | 1.6         | 0              | Pretendard    |
| Small / Meta     | 11px   | 400    | 1.5         | 0              | Pretendard    |
| Tiny / Tags      | 10px   | 500-700| 1.4         | 0              | Pretendard    |
| Data Numbers     | 18-20px| 800    | 1.2         | 0              | Plus Jakarta Sans |
| Table Header     | 11px   | 600    | 1.4         | 0.5px          | Pretendard    |
| Table Body       | 12px   | 400    | 1.4         | 0              | Pretendard    |
| Nav Item         | 12px   | 500    | 1           | 0              | Pretendard    |

### Typography Rules
- All Korean text uses Pretendard
- All numbers, prices, percentages use Plus Jakarta Sans for visual weight
- Never use Inter, Roboto, or Arial as primary font
- Headlines are tight (negative letter-spacing), body is relaxed
- Data values (prices, stats) always use the heavy weight (800)

---

## 4. Component Stylings

### Buttons

| Variant    | Background        | Text Color | Border           | Border Radius | Padding        |
| ---------- | ----------------- | ---------- | ---------------- | ------------- | -------------- |
| Primary    | `--color-primary` | `#FFFFFF`  | none             | 4px           | 6px 14px       |
| CTA        | `--color-action`  | `#FFFFFF`  | none             | 4px           | 8px 16px       |
| Outline    | `#FFFFFF`         | `--color-gray-600` | 1px `--color-gray-200` | 4px  | 6px 14px       |
| City Tab   | `#FFFFFF`         | `--color-primary`  | 2px `--color-primary`  | 4px  | 5px 12px       |
| City Active| `--color-primary` | `#FFFFFF`  | 2px `--color-primary`  | 4px  | 5px 12px       |
| Tag/Pill   | `--color-gray-100`| `--color-gray-600` | none             | 3px           | 2px 8px        |

**Hover states**: Primary/CTA darken 10%. Outline gets light gray background. Tags no hover.

### Cards

| Variant         | Background | Border                 | Border Radius | Padding | Shadow (hover)          |
| --------------- | ---------- | ---------------------- | ------------- | ------- | ----------------------- |
| Default         | `#FFFFFF`  | 1px `--color-gray-100` | 8px           | 20px    | `0 2px 12px rgba(0,0,0,0.06)` |
| City Compare    | `#FFFFFF`  | 1px `--color-gray-100` | 8px           | 0       | none                    |
| Result          | `--color-blue-light` | 1px `#B8D4FE`  | 8px           | 20px    | none                    |
| Revenue Panel   | `#FFF9F0`  | 1px `#FFE0B2`          | 8px           | 20px    | none                    |

**Card rules**:
- Never use cards in the hero section
- Cards must have a purpose (data display, listing, interaction)
- No decorative cards or empty visual cards
- City compare cards have a colored top header bar

### Directory Listing Card

```
┌─────────────────────────────────────────────────┐
│  [Avatar 48x48]  Company Name (bold)     ★ 4.9  │
│                  Description text         47건   │
│                  [⭐ 프리미엄] [다낭] [법무]      │
└─────────────────────────────────────────────────┘
```

- Layout: flex row, avatar left, info center, rating right
- Avatar: 48x48, rounded 8px, dashed border placeholder
- Premium badge: gold background `#FFF3CD`, text `#856404`
- City tag: blue background `#E3F2FD`, text `--color-primary`
- Category tag: gray background `--color-gray-100`, text `--color-gray-600`

### Form Inputs

| Element   | Background          | Border                 | Border Radius | Height |
| --------- | ------------------- | ---------------------- | ------------- | ------ |
| Text Input| `--color-gray-100`  | 1px `--color-gray-200` | 4px           | 36px   |
| Select    | `--color-gray-100`  | 1px `--color-gray-200` | 4px           | 36px   |
| Label     | —                   | —                      | —             | —      |

- Label: 11px, weight 600, color `--color-gray-600`, margin-bottom 4px
- Input groups: margin-bottom 14px

### Tables

- Header: background `--color-gray-100`, font 11px uppercase, weight 600, letter-spacing 0.5px
- Body: padding 12px 14px, border-bottom 1px `--color-gray-100`
- Summary row: bold, background `#F5F5F0`
- Horizontal scroll on mobile

### Badges

| Badge          | Background          | Text Color        | Font Size | Weight |
| -------------- | ------------------- | ----------------- | --------- | ------ |
| 🤖 AI 요약     | `--color-green-light` | `--color-success` | 10px      | 700    |
| ✅ 전문가 검증  | `--color-blue-light`  | `--color-primary` | 10px      | 700    |
| ⭐ 프리미엄     | `#FFF3CD`            | `#856404`         | 10px      | 500    |
| 💰 Revenue     | `--color-red-light`   | `--color-action`  | 10px      | 700    |
| MVP            | `--color-success`    | `#FFFFFF`         | 9px       | 700    |

---

## 5. Layout Principles

### Spacing Scale

| Token  | Value | Usage                             |
| ------ | ----- | --------------------------------- |
| xs     | 4px   | Icon gaps, tight padding          |
| sm     | 8px   | Button gaps, tag gaps             |
| md     | 16px  | Card gaps, grid gaps              |
| lg     | 24px  | Section padding                   |
| xl     | 32px  | Main content padding              |
| 2xl    | 48px  | Hero padding                      |

### Grid System

| Context        | Type        | Columns | Gap  | Max Width |
| -------------- | ----------- | ------- | ---- | --------- |
| City Compare   | CSS Grid    | 5       | 16px | 1200px    |
| Simulators     | CSS Grid    | 3       | 16px | 1200px    |
| Simulator Form | CSS Grid    | 280px + 1fr | 16px | —    |
| News List      | CSS Grid    | 2       | 16px | 1200px    |
| Directory      | Stack       | 1       | 12px | 800px     |

### Page Structure

```
[Global Nav - sticky top]
[Hero Section - dark bg, full width]
[City Filter Tabs - if applicable]
[Content Sections - max-width 1200px, centered]
  [Section Header - title + "전체 보기 →" link]
  [Section Content - grid/table/list]
[Newsletter CTA - full width, blue gradient]
[Footer]
```

---

## 6. Depth & Elevation

| Level    | Shadow                              | Usage                    |
| -------- | ----------------------------------- | ------------------------ |
| Level 0  | none                                | Default cards, tables    |
| Level 1  | `0 2px 12px rgba(0,0,0,0.06)`      | Card hover               |
| Level 2  | `0 4px 24px rgba(0,0,0,0.06)`      | Canvas container         |
| Level 3  | `0 8px 32px rgba(0,0,0,0.12)`      | Modal, dropdown          |

---

## 7. Do's and Don'ts

### Do
- Use data tables and comparison charts as primary content format
- Use city color-coding consistently across all pages
- Show numbers in Plus Jakarta Sans bold (800) for visual impact
- Use simulators as the interactive centerpiece of key pages
- Keep Korean text natural and professional (존댓말)
- Use section headers with "전체 보기 →" link pattern

### Don't
- Don't make it look like a community forum or 네이버 카페
- Don't use free-form text walls — structure everything
- Don't use Inter, Roboto, or Arial as primary fonts
- Don't use decorative cards without data purpose
- Don't stack more than 2 CTAs in any section
- Don't use emojis in body text (only in section headers and card icons)
- Don't use dark mode — target audience prefers light professional interfaces
- Don't use rounded pill buttons for primary actions (save for tags only)

---

## 7.5. CRITICAL: Anti-AI-Slop Rules (AI가 만든 티를 없애는 규칙)

This is the most important section. AI-generated designs have recognizable patterns.
This site must look like a HUMAN designer built it. Follow every rule below.

### Colors — 절대 하지 말 것
- ❌ Purple-to-blue gradient on white background (가장 흔한 AI 패턴)
- ❌ Purple (#6C5CE7, #A855F7, #8B5CF6) as primary color anywhere
- ❌ Pastel rainbow color schemes
- ❌ Gradient backgrounds on cards
- ❌ Neon or overly saturated accent colors
- ✅ Use ONLY the colors defined in Section 2. No exceptions.
- ✅ Most of the page should be warm white (#FAFAF8) + navy text (#1A1A2E)
- ✅ Color should feel restrained. Blue (#0052CC) appears only on interactive elements.

### Typography — AI가 피하는 것들을 해라
- ❌ Inter, Roboto, Arial, system-ui, Poppins, Montserrat, Noto Sans KR (AI 기본 선택지)
- ❌ All text same weight (AI는 weight 변화를 잘 안 줌)
- ❌ Uniform font sizes across all elements
- ✅ Strong weight contrast: 800 for headlines vs 400 for body
- ✅ Number data must use Plus Jakarta Sans 800 — this creates a "financial terminal" feel
- ✅ Mix font families intentionally: Korean body (Pretendard) vs English data (Plus Jakarta Sans)

### Layout — 균일함을 깨라
- ❌ Every section using the same 3-column card grid (AI의 가장 큰 습관)
- ❌ Perfectly symmetrical layouts everywhere
- ❌ Same padding/margin on every section
- ✅ Vary section layouts: table → cards → sidebar+content → full-width bar → list
- ✅ Hero is full-bleed dark. Comparison section is light with cards. Simulator is 2-column asymmetric. Newsletter is full-bleed blue. Each section feels different.
- ✅ Let data density vary: city compare cards are tight, retire cost table is spacious
- ✅ Use intentional whitespace breaks between major sections

### Cards & Shadows — 절제하라
- ❌ Every card with rounded corners + shadow + gradient border (AI 패턴)
- ❌ Cards with thick borders or colored borders on all sides
- ❌ Hover effects on everything (glow, scale-up, color shift)
- ❌ Cards inside cards (nested card pattern)
- ✅ Cards at rest: NO shadow. Just 1px #F0EFEC border.
- ✅ Shadow ONLY on hover, and very subtle: 0 2px 12px rgba(0,0,0,0.06)
- ✅ Border radius: 8px on cards, 4px on buttons. Not 12px, not 16px, not 24px.
- ✅ If removing the card border doesn't hurt readability, remove it.

### Icons & Decoration — 줄여라
- ❌ Icon for every menu item, every card, every feature
- ❌ Decorative SVG illustrations (blobs, waves, abstract shapes)
- ❌ Gradient mesh backgrounds
- ❌ Floating particles, animated backgrounds
- ❌ Hero images that are generic stock photos (handshake, skyline, laptop)
- ✅ Icons only where they add meaning (category icons in directory, city emojis in compare)
- ✅ Emoji usage: ONLY in section headers as visual anchors (🏙️ 도시별 비교). Never in body text.
- ✅ No decorative elements. Data IS the decoration.

### Buttons & CTAs — 과하지 않게
- ❌ Gradient buttons
- ❌ Buttons with icons + text + arrow (3중 장식)
- ❌ Pill-shaped primary buttons (rounded-full)
- ❌ More than 2 CTAs per section
- ❌ "Get Started" / "Learn More" generic CTA text
- ✅ Flat solid color buttons. Blue (#0052CC) or Red (#E63946).
- ✅ Button radius: 4px (sharp, professional — not rounded-lg)
- ✅ CTA text must be specific: "비용 산출", "에이전트 찾기", "구독하기"

### Motion & Animation — 거의 쓰지 마라
- ❌ Page load animations on every element (fade-in cascade)
- ❌ Scroll-triggered animations
- ❌ Parallax effects
- ❌ Bouncing, pulsing, or glowing elements
- ✅ Hover transitions only: color change 0.15s, shadow 0.2s
- ✅ Page transitions: none (instant navigation)
- ✅ The only animation allowed: mobile hamburger menu open/close

### Content & Copy — 사람처럼 써라
- ❌ "AI-powered", "지능형", "스마트", "혁신적인" (AI가 좋아하는 수식어)
- ❌ "원스톱", "올인원", "게임체인저" (마케팅 클리셰)
- ❌ Overly enthusiastic tone ("놀라운!", "완벽한!", "최고의!")
- ❌ Every section starting with a subtitle explaining what it is
- ✅ Dry, factual, matter-of-fact tone. Like a financial report.
- ✅ Numbers speak louder than adjectives. "$2,500" > "합리적인 비용"
- ✅ Section headers are short nouns: "도시별 비교", "시뮬레이터", "최신 뉴스"
- ✅ The site SHOWS data, it doesn't TELL you how great it is.

### Reference Sites (이런 느낌으로 만들어라)
- Stripe.com — clean, restrained, data-forward
- Linear.app — minimal, precise, no decoration
- Bloomberg Terminal — dense data, functional beauty
- KOTRA 해외시장뉴스 — Korean professional information site
- Do NOT reference: Dribbble trends, Behance showcases, or any "landing page template"

### The Ultimate Test
Look at the finished page and ask:
1. "Could this be a WordPress theme preview?" → If yes, redesign.
2. "Could this be on Dribbble's trending?" → If yes, tone it down.
3. "Would a Korean accountant in their 50s trust this site?" → If yes, ship it.
4. "Does every visual element serve a data purpose?" → If not, remove it.

---

## 8. Responsive Behavior

### Breakpoints

| Name     | Min Width | Columns Adjustment              |
| -------- | --------- | ------------------------------- |
| Desktop  | 1024px    | Full layout as designed         |
| Tablet   | 768px     | 5-col → 3-col, sidebar collapses |
| Mobile   | < 768px   | Single column, hamburger nav    |

### Mobile Rules
- Navigation collapses to hamburger menu
- City compare cards: 2 columns on tablet, 1 on mobile
- Simulator forms stack vertically (form above, result below)
- Tables scroll horizontally
- Newsletter bar stacks (text above, form below)
- Directory cards: full width
- Hero search bar: full width with smaller padding
- City filter tabs: horizontal scroll

### Touch Targets
- Minimum 44x44px for all interactive elements
- City tab pills: minimum 36px height

---

## 9. Agent Prompt Guide

### Quick Color Reference
```
Brand blue: #0052CC
Dark bg: #1A1A2E
Action red: #E63946
Success: #2D936C
Warning: #F4A261
Page bg: #FAFAF8
```

### Key Component Prompts

**Hero Section:**
"Dark gradient background (#1A1A2E → #0F3460) with subtle pattern overlay. Centered white text. City filter chips below subtitle. Full-width search bar. Trust metrics line at bottom."

**City Compare Card:**
"Compact card with colored top header bar. City name with emoji. 4 stat rows: label left, bold value right. No hover shadow."

**Simulator:**
"Two-column layout: form inputs left (280px), result card right (flex 1). Result card uses light blue background. Line items with label-value rows. CTA buttons at bottom."

**Directory Card:**
"Horizontal card: 48px avatar left, company info center (name, description, tag pills), star rating right-aligned. Premium badge in gold. City tags in blue."

**Section Header:**
"Flex row: h3 title left, '전체 보기 →' link right. Padding 24px horizontal, 24px top, 0 bottom."
