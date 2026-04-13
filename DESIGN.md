# Design Brief

## Direction

ShineStar Makeup Studio & Academy — Ultra-premium light pinkish-white luxury portfolio with advanced 3D animations, glassmorphism effects, and refined elegance.

## Tone

Sophisticated luxury with warm subtlety: soft cream/white surfaces with rose-gold accents, delicate blurry glass-morphism layers, ambient glow halos, and smooth 3D animations creating weightless, elevated premium positioning.

## Differentiation

Soft layered glow effects combined with glassmorphism—frosted glass cards with subtle blur and rose-gold/champagne halos—create premium ambient depth without appearing cheap or overwrought. Ultra-refined, nothing dull.

## Color Palette

| Token      | OKLCH         | Role                           |
|------------|---------------|--------------------------------|
| background | 0.97 0.008 310 | Warm cream white               |
| foreground | 0.15 0.015 310 | Deep rose-brown text           |
| card       | 0.99 0.004 0   | Near-white frosted glass       |
| primary    | 0.70 0.18 320  | Rose gold accent               |
| accent     | 0.78 0.16 85   | Warm champagne/golden          |
| muted      | 0.92 0.008 310 | Light blush neutral            |

## Typography

- Display: Instrument Serif Italic — elegant, refined headings
- Body: Satoshi — modern, clean UI and body copy
- Scale: hero text-5xl md:text-7xl, h2 text-3xl md:text-5xl, body text-base

## Elevation & Depth

Glassmorphism with backdrop blur (8–12px), frosted glass cards (opacity 0.7–0.8), soft layered shadows (pink+rose undertone), ambient rose-gold glow halos creating depth without visual weight.

## Structural Zones

| Zone    | Background                | Border                  | Notes                                  |
|---------|---------------------------|-------------------------|----------------------------------------|
| Header  | glass-card (0.98 opacity) | border (0.90 OKLCH)     | Subtle sticky header with glass effect |
| Hero    | background gradient       | —                       | Cream background, floating 3D elements |
| Content | background (0.97)         | —                       | Alternating card/background sections   |
| Cards   | glass-card with glow      | accent border (soft)    | Frosted glass, rose-gold glow, shadow  |
| Footer  | glass-card               | border top              | Contact info, links, social            |

## Spacing & Rhythm

Spacious vertical rhythm (6rem sections, 2rem card gaps) with soft micro-spacing (0.5–1rem). Card-based layout alternates full-bleed and contained sections for visual interest.

## Component Patterns

- Buttons: rounded-lg, bg-primary with shadow-glow, smooth transitions
- Cards: glass-card with border, shadow-medium, float-in animation
- Badges: rounded-full, text-primary bg-primary/8
- Links: text-primary underline-offset-2 hover:text-accent

## Motion

- Entrance: float-in (0.8s ease-out) for cards on load
- Hover: scale and glow intensification on cards
- Decorative: float-gentle (4s infinite) for floating elements, glow-pulse (3s) for accents
- All easing: cubic-bezier(0.4, 0, 0.2, 1) for premium smoothness

## Constraints

- No garish full-page gradients; use soft layered overlays with subtle glow
- Maintain AA+ contrast: foreground 0.15 on background 0.97 (diff 0.82 ✓)
- All animations smooth, never bouncy; premium feel throughout
- Glassmorphism layers keep UI readable while adding depth

## Signature Detail

Soft rose-gold glow halos that bloom gently around interactive elements, combined with frosted glass card surfaces, creating an ambient luxury environment that feels refined, modern, and unforgettably premium.
