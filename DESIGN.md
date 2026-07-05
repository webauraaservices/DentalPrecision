---
name: Clinical Precision
colors:
  surface: '#f9f9fc'
  surface-dim: '#dadadd'
  surface-bright: '#f9f9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f6'
  surface-container: '#eeedf0'
  surface-container-high: '#e8e8eb'
  surface-container-highest: '#e2e2e5'
  on-surface: '#1a1c1e'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3033'
  inverse-on-surface: '#f0f0f3'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838483'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c7c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#f9f9fc'
  on-background: '#1a1c1e'
  surface-variant: '#e2e2e5'
typography:
  display-xl:
    fontFamily: Cormorant Garamond
    fontSize: clamp(3.5rem, 10vw, 8rem)
    fontWeight: '800'
    lineHeight: '0.79'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Cormorant Garamond
    fontSize: clamp(2.5rem, 5vw, 4rem)
    fontWeight: '700'
    lineHeight: '0.95'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Cormorant Garamond
    fontSize: 2rem
    fontWeight: '700'
    lineHeight: '1.05'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Cormorant Garamond
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Cormorant Garamond
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Cormorant Garamond
    fontSize: 0.75rem
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style
The design system is engineered for a high-end dental environment, balancing clinical sterility with avant-garde modernism. The brand personality is authoritative, sophisticated, and technologically advanced. It avoids traditional dental tropes (blue hues, tooth icons) in favor of a high-fashion, architectural aesthetic that evokes trust through precision.

The visual style is a hybrid of **Minimalism** and **Glassmorphism**. It utilizes a monochrome palette to emphasize form and typography, using "Surface Stone" and "Surface Zinc" to prevent the interface from feeling cold. Heavy whitespace and large-scale, high-impact typography create a sense of spaciousness and luxury.

## Colors
The palette is strictly curated to reflect a high-tech clinical environment. 

- **Primary Black (#000000):** Used for primary typography and high-action components to provide maximum contrast.
- **White (#FFFFFF):** The base for glass layers and high-clarity surfaces.
- **Surface Stone (#FAFAF9):** The primary background color to provide a warm, premium clinical feel.
- **Surface Zinc (#E4E4E7):** Used for subtle borders and secondary container backgrounds.

Translucent variants (White/20, White/80, White/90) are paired with backdrop blurs (20px to 40px) to create depth without adding color complexity.

## Typography
The typography is the core identity of this design system. It uses "Cormorant Garamond" exclusively. 

**Headlines:** Must use Heavy (700) or ExtraBold (800) weights. Leading is intentionally tight (0.79 to 1.05) to create a "blocked" architectural look. Use negative letter spacing for all headlines above 32px.

**Responsive Sizing:** Use `clamp()` for all major display and headline roles to ensure the typography remains impactful across mobile and ultra-wide displays.

**Body & Labels:** Body text remains functional with generous leading (1.5-1.6) for readability. Labels should use uppercase styling with increased letter spacing to provide a technical, systematized feel.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop (12 columns, 1440px max-width) and a **Fluid Grid** on mobile. 

- **Spaciousness:** Use large vertical margins (80px, 120px, 160px) between sections to evoke a sense of premium, unhurried service.
- **Rhythm:** A 4px baseline grid governs all minor spacing (padding, gaps).
- **Alignment:** Elements should be strictly aligned to the grid edges to reinforce the "precision" brand pillar. Use asymmetrical layouts (e.g., content spanning columns 1-6 while 7-12 remain empty) to create an editorial feel.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional shadows. 

- **Surface Layers:** Use `White/80` or `White/90` with a `backdrop-filter: blur(24px)` for primary UI overlays. 
- **Borders:** Instead of heavy shadows, use 1px solid strokes in `Surface Zinc` or `White/20` to define edges.
- **Interaction:** On hover, depth is signaled by subtle scaling (1.02x) and an increase in backdrop-blur intensity rather than shadow displacement.

## Shapes
The design system employs a refined roundedness strategy that adapts to the device context to optimize ergonomics:

- **Mobile:** 12px (xl) corner radius for cards and primary containers.
- **Desktop:** 16px (2xl) corner radius for cards and primary containers.
- **Buttons:** Always use a fully rounded (pill) shape to contrast with the structured, rectangular nature of the grid.
- **Media:** All imagery must have `overflow: hidden` to ensure consistency with container radii.

## Components

**Navigation Bar**
- A fixed, top-aligned bar using `White/80` glassmorphism. 
- Integrated 1px bottom border in `Surface Zinc`.
- Blur should be significant (40px) to ensure text legibility over scrolling content.

**Buttons**
- **Primary:** Solid `Black` background, `White` text, pill-shaped. Scale effect: `1.05x` on hover.
- **Secondary:** Transparent background, 1.5px `Black` border.
- **Text:** Bold, uppercase labels.

**Cards**
- Minimalist containers with `Surface Stone` background or `White/90` glass.
- No visible shadows; use 1px `Surface Zinc` borders.
- All content (images/video) must use `overflow: hidden` to match the 16px desktop radius.

**Input Fields**
- Underline-only or subtle `Surface Zinc` filled states. 
- Focus state: Transition to a 2px `Black` bottom border.
- Placeholder text: `Surface Zinc` (darker variant), set in all-caps label style.

**Status Chips**
- Small, pill-shaped markers with `Surface Zinc` background and `Black` text. 
- High-contrast, no icons.