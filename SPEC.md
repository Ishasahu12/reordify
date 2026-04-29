# Reordify — Inventory Decision Engine for D2C Brands

## 1. Concept & Vision

Reordify tells Shopify/D2C brands exactly what to restock, when, and how much — before they lose sales. The product feels like a trusted advisor: decisive, clear, action-first. Every screen answers one question: "What should I do next?" No dashboards to interpret. No complex reports. Just decisions.

## 2. Design Language

### Aesthetic Direction
Minimal SaaS with strong visual hierarchy. Decision cards are the hero. Color communicates urgency (red/yellow/green) while CTAs use the brand green. Generous whitespace creates breathing room and premium feel.

### Color Palette
- **Background:** #FFFFFF (pure white)
- **Surface:** #F8FAFB (subtle off-white for cards)
- **Primary/Action:** #07D568 (vibrant green)
- **Primary Hover:** #05b355
- **Critical/Stockout:** #EF4444 (red)
- **Warning/Risk:** #F59E0B (amber)
- **Healthy:** #10B981 (green)
- **Text Primary:** #0F172A
- **Text Secondary:** #64748B
- **Border:** #E2E8F0 (subtle)
- **Path Line:** rgba(7, 213, 104, 0.15)

### Typography
- **Headings:** Poppins, 700 weight, tight line-height (1.15)
- **Body:** DM Sans, 400/500 weight, relaxed line-height (1.6)
- **Scale:** Hero: 56px, H2: 40px, H3: 24px, Body: 16px, Small: 14px

### Spatial System
- Section gaps: 96px
- Element gaps: 16–24px
- Card padding: 24px
- Border radius: 16px (cards), 12px (buttons), 8px (badges)

### Motion Philosophy
- **Hover:** lift effect (translateY -3px) with shadow expansion
- **Scroll reveals:** fade-up with stagger, 0.6s ease-out
- **Path line:** draws on scroll, section-aware color changes
- **Micro-animations:** number counting, pulse on critical, arrow bounce on action

## 3. Layout & Structure

### Navigation
- Fixed top, white background with subtle shadow on scroll
- Left: "Reordify" wordmark (text only, no icon)
- Right: Product, Pricing, Free Demo (pill button)

### Page Flow
1. **Hero** — Decision card demo + headline
2. **Problem** — Two pain points with animated lines
3. **Shift** — From confusion to clarity (bento grid)
4. **Walkthrough** — Product flow screens
5. **Impact** — Three value propositions
6. **Trust** — Social proof badges
7. **Final CTA** — Gradient background

### Visual Flow
- Animated SVG path line flows through sections (z-index: 0, behind elements but visible)
- Line opacity 85%, stroke-width 3, purple-to-green gradient
- Animated active flow path draws on scroll
- Cards have higher z-index, line flows beneath them

## 4. Features & Interactions

### Decision Card (Hero)
```
🔴 Hydration Pack
Stockout in 5 days
$1,240 at risk

👉 Order 120 units today
```
- Red indicator dot with pulse animation
- Number counting animation for "at risk" value
- Hover: lift + shadow expansion
- Action arrow with subtle bounce

### Free Demo Popup
Clean modal with 3 steps:
1. Connect store (Shopify icon)
2. Analyzing store (progress bar)
3. Results: "$4,320 at risk" + "5 products running out"

### Pathway Line (DO NOT MODIFY)
- SVG curved path flows through all sections
- CSS properties (locked):
  - `display: block` (visible on all screens)
  - `opacity: 0.85`
  - `z-index: 0` (behind cards)
  - `stroke-width: 3`
  - `stroke-dasharray: 12 10`
  - `stroke: url(#flowGradient)` (purple-to-green gradient)
- Animated active flow path draws on scroll
- Section context changes line color via gradients

### Product Walkthrough
- 5 screen thumbnails in bento grid
- Non-functional buttons (hover feedback only)
- Focus on visual understanding

### Problem Section
- Animated SVG lines radiating from problem areas
- Red lines for loss, green for positive outcomes
- Subtle, smooth animation

### Icons (Lucide style, inline SVG)
- $ for revenue/money
- Clock for time/days
- AlertTriangle for warnings
- ArrowRight for actions
- CheckCircle for healthy
- Package for inventory

## 5. Component Inventory

### Decision Card
- White background (#F8FAFB)
- Border: 1px solid #E2E8F0
- Border-radius: 16px
- Padding: 24px
- Left accent bar (4px, colored by status)
- States: default, hover (lift + shadow)

### Status Badge
- Pill shape
- Colored dot + text
- Variants: Critical (red), Risk (amber), Healthy (green)

### Primary Button
- Background: #07D568
- White text
- Padding: 14px 28px
- Border-radius: 12px
- Hover: lift + deeper shadow

### Secondary Button
- Transparent background
- Green border (2px)
- Green text
- Hover: light green fill

### Bento Grid Item
- Rounded corners (16px)
- Subtle shadow
- Image/illustration inside
- Hover: slight lift

### Section Container
- Max-width: 1200px
- Centered
- Generous vertical padding

## 6. Technical Approach

- **Stack:** Single HTML file, embedded CSS/JS
- **Fonts:** Google Fonts (Poppins, DM Sans)
- **Icons:** Inline SVG (Lucide-inspired)
- **Animations:** CSS transitions + Intersection Observer
- **No dependencies** except Google Fonts

### Sections
1. Hero with decision card
2. Problem (2 cards with animated lines)
3. Shift (bento grid of 5 screens)
4. Walkthrough (3-step flow)
5. Impact (3 value cards)
6. Trust (3 badges)
7. CTA (gradient background)
