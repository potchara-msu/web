---
name: Nebula Voyage
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#424754'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#6b38d4'
  on-secondary: '#ffffff'
  secondary-container: '#8455ef'
  on-secondary-container: '#fffbff'
  tertiary: '#5f5293'
  on-tertiary: '#ffffff'
  tertiary-container: '#786bad'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#e7deff'
  tertiary-fixed-dim: '#ccbeff'
  on-tertiary-fixed: '#1e0e4e'
  on-tertiary-fixed-variant: '#4a3d7c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is centered on the intersection of high-technology AI and the fluid, optimistic nature of modern travel. It targets an audience that values efficiency, inspiration, and a premium digital experience. 

The visual style is **Futuristic Glassmorphism**. It leverages translucent surfaces, vibrant background blurs, and soft gradients to create a sense of depth and intelligence. The interface should feel like an ethereal "cockpit" for exploration—clean, airy, and sophisticated. Every interaction should reinforce a feeling of effortless guidance, using light and color to signal AI "thought" processes and premium service levels.

## Colors

The color palette is anchored by a high-energy "Nebula" gradient that transitions from **Electric Blue** to **Vibrant Purple**. This gradient represents the AI engine and should be used for primary actions, progress indicators, and brand-defining moments.

- **Primary & Secondary:** Used for high-emphasis buttons, active states, and AI-driven suggestions.
- **Soft Lavender:** Utilized for secondary backgrounds, selected states, or subtle borders to soften the technical edge.
- **Backgrounds:** Primarily **White (#FFFFFF)** or **Ghost White (#F8FAFC)** to maintain a clean, high-contrast environment.
- **Glow Accents:** Subtle outer glows using the secondary purple are applied to AI-suggested routes or active "Nebula" features to create a "living" UI.

## Typography

The typography uses **Plus Jakarta Sans** across all levels to maintain a friendly yet professional geometric feel. The type scale is designed with generous line heights to ensure legibility against blurred glass backgrounds.

- **Headlines:** Use heavy weights (700-800) with slight negative letter spacing for a modern, impactful look.
- **Body:** Standardized at 16px for optimal reading, utilizing a dark slate color (#1E293B) to contrast against the bright, ethereal background.
- **Labels:** Used for metadata (flight numbers, durations, dates), employing increased letter spacing and uppercase styling for a technical, precise aesthetic.

## Layout & Spacing

This design system follows a **Fluid Grid** model with a focus on breathable whitespace. A 12-column system is used for desktop, collapsing to 4 columns for mobile.

- **Negative Space:** Use generous "Stack" spacing to separate distinct travel segments (e.g., flights from hotels).
- **Glass Containers:** Content is grouped into semi-transparent cards. These cards should have consistent internal padding of 24px (3 units) to feel premium and uncrowded.
- **Responsiveness:** On mobile, margins reduce to 16px, and horizontal scrolls are preferred for lists of destinations or chips to maintain the "infinite" feel of the AI planner.

## Elevation & Depth

Depth is conveyed through a combination of **Glassmorphism** and **Ambient Shadows**. 

1.  **Level 0 (Base):** Subtle background gradients (linear, 45deg, White to Light Lavender).
2.  **Level 1 (Cards):** Backdrop blur (20px-40px) with a semi-transparent white fill (70% opacity). Borders are 1px solid white at 40% opacity to define the edge without visual weight.
3.  **Level 2 (Active/Hover):** Soft, diffused shadows using a tint of the secondary purple (`box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1)`).
4.  **Level 3 (AI Focus):** A subtle "Outer Glow" effect to make specific AI recommendations pop from the screen.

## Shapes

The shape language is consistently **Rounded**, reflecting a friendly and accessible personality. 

- **Standard Radius:** 16px (1rem) is the default for all cards and containers to create a soft, modern look.
- **Buttons & Chips:** Use `rounded-lg` (16px) or fully pill-shaped (for tags/filters) to contrast with the more structured layout of the cards.
- **Inputs:** Maintain a 12px radius to align with the overall softness of the interface.

## Components

- **Buttons:** Primary buttons use the Nebula gradient with white text. Secondary buttons are "Glass" buttons with a purple border and text. 
- **Chips:** Highly rounded (pill-shaped). Use Soft Lavender backgrounds for inactive states and the primary gradient for selected filters.
- **Cards:** The core of the UI. Features a backdrop-blur (glass effect), 16px corner radius, and a 1px white border.
- **AI Suggestion Box:** Distinguished by a thin, glowing purple border and a subtle pulse animation to signify real-time data processing.
- **Input Fields:** Minimalist with a soft lavender bottom border or a subtle glass fill. Focus states should trigger a soft blue outer glow.
- **Itinerary Timeline:** A vertical line using the primary-to-secondary gradient, with nodes that glow when hovered.