---
name: Serene Nomad
colors:
  surface: '#f8f9ff'
  surface-dim: '#d1dbec'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dfe9fa'
  surface-container-highest: '#d9e3f4'
  on-surface: '#121c28'
  on-surface-variant: '#3f4944'
  inverse-surface: '#27313e'
  inverse-on-surface: '#eaf1ff'
  outline: '#6f7a74'
  outline-variant: '#bec9c3'
  surface-tint: '#086b53'
  primary: '#005440'
  on-primary: '#ffffff'
  primary-container: '#0f6e56'
  on-primary-container: '#9aedcf'
  inverse-primary: '#84d6b9'
  secondary: '#885200'
  on-secondary: '#ffffff'
  secondary-container: '#fdad4e'
  on-secondary-container: '#704200'
  tertiary: '#484948'
  on-tertiary: '#ffffff'
  tertiary-container: '#60615f'
  on-tertiary-container: '#dcdcda'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a0f3d4'
  primary-fixed-dim: '#84d6b9'
  on-primary-fixed: '#002117'
  on-primary-fixed-variant: '#00513e'
  secondary-fixed: '#ffdcbb'
  secondary-fixed-dim: '#ffb869'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#673d00'
  tertiary-fixed: '#e2e3e0'
  tertiary-fixed-dim: '#c6c7c4'
  on-tertiary-fixed: '#1a1c1b'
  on-tertiary-fixed-variant: '#454745'
  background: '#f8f9ff'
  on-background: '#121c28'
  surface-variant: '#d9e3f4'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  price-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 22px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 20px
  stack-gap-sm: 8px
  stack-gap-md: 16px
  stack-gap-lg: 24px
  section-margin: 32px
  grid-gutter: 16px
---

## Brand & Style

The design system is built on a "fintech-meets-travel" narrative, blending the precision and trust of a modern financial tool with the warmth and inspiration of a high-end travel concierge. The personality is organized yet welcoming, prioritizing clarity to reduce the cognitive load often associated with complex trip planning.

The style is **Modern Minimalism with Soft Tactile elements**. It utilizes expansive white space, a light "paper" background, and carefully weighted typography to create an airy, premium feel. Every interaction should feel intentional and calm, evoking the emotional response of a well-organized itinerary before a journey begins.

## Colors

This design system uses a curated palette to balance professional utility with warmth:

- **Primary (#0F6E56):** A deep teal used for primary actions, navigation states, and branding. It conveys stability and growth.
- **Secondary (#BA7517):** A warm amber reserved for prices, callouts, and "magic" moments (like AI suggestions). It provides a high-contrast focal point against the teal.
- **Background (#FAFAF7):** A soft, "off-white" paper tone that reduces eye strain and distinguishes the UI from generic pure-white apps.
- **Neutral (#4B5563):** A balanced gray for body copy and secondary information, ensuring high legibility without the harshness of pure black.
- **Surface:** White (#FFFFFF) is used for card backgrounds to create a subtle lift against the soft-white page background.

## Typography

The typography system prioritizes Thai legibility and a friendly, rounded aesthetic. **Plus Jakarta Sans** is used for headlines to provide a modern, geometric structure with soft terminals. **Be Vietnam Pro** is used for all body and UI labels; its open counters and humanist traits ensure excellent readability for both Thai and Latin scripts at small sizes.

For Thai text, line heights are increased by approximately 10-15% compared to standard Latin defaults to prevent tall vowel marks from overlapping. Bold weights are used sparingly to highlight key travel data like dates and flight numbers.

## Layout & Spacing

The layout follows a **Fluid Grid** model optimized for mobile-first consumption. 

- **Margins:** A standard 20px horizontal margin is applied to the main container to provide breathing room.
- **Rhythm:** An 8px linear scale governs all spacing. Use 16px (md) for internal component padding and 24px (lg) for vertical spacing between distinct content blocks.
- **Mobile Reflow:** On mobile devices, cards should span the full width of the container minus margins. On larger screens (tablets), cards may transition to a 2-column masonry or grid layout.
- **Visual Breathing Room:** Use generous top padding (32px+) for section headers to maintain the "airy" brand promise.

## Elevation & Depth

This design system uses **Tonal Layers** combined with **Ambient Shadows** to create a sense of organized hierarchy.

1.  **Level 0 (Base):** The #FAFAF7 background.
2.  **Level 1 (Cards):** Pure white (#FFFFFF) surfaces with a very soft, diffused shadow (0px 4px 20px rgba(0, 0, 0, 0.04)). This creates a "lifted" effect without looking heavy.
3.  **Level 2 (Modals/Overlays):** Pure white surfaces with a more pronounced shadow (0px 10px 30px rgba(0, 0, 0, 0.08)) and a slight background dimming (20% opacity black).

Borders are rarely used for containment; instead, the contrast between the off-white background and white card surfaces defines the structure.

## Shapes

The shape language is defined by **Roundedness Level 2**. 

- **Primary Cards:** Use a consistent 16px (1rem) corner radius.
- **Buttons & Inputs:** Use a 12px (0.75rem) corner radius to feel substantial but precise.
- **Chips & Tags:** Always use "Full" or "Pill" rounding (height / 2) to distinguish them from interactive buttons.
- **Images:** Any featured travel photography should inherit the 16px corner radius of its parent card.

## Components

### Buttons
- **Primary:** Filled Teal (#0F6E56) with white text. High-contrast, 12px radius.
- **Secondary:** Ghost style with Teal border and text, or a soft Teal tint background (5% opacity) for a subtle "fintech" look.
- **Price Action:** Amber (#BA7517) is used specifically for "Book Now" or final conversion buttons to draw the eye.

### Chips (Filters)
Pill-shaped with a 1px border (#E5E7EB). Active state uses a Primary Teal fill with white text.

### Cards
White background, 16px radius, soft shadow. Content inside should have 16px or 20px padding. Use a "Price Tag" style in the top right corner using the secondary amber color for immediate visibility.

### Inputs
Light gray background (#F3F4F6) or white with a subtle border. Focus state uses a 2px Teal border. Labels are always positioned above the field for clarity.

### Iconography
Thin-line (1.5pt stroke) icons. Use a slightly rounded cap and join style to match the typography. Icons should be monochrome (Neutral #4B5563) unless they are active navigation items (Teal).

### Progress Indicators
Thin, horizontal bars using the Teal primary color. Avoid heavy circular loaders; use skeleton screens to maintain the airy, fast feel.