---
name: BombWax
description: Bold studio design for rings with personal voice.
colors:
  ink: '#151515'
  paper: '#fff'
  red: '#c91b25'
  red-dark: '#a3111b'
  muted: '#545454'
  line: '#d7d7d7'
  soft: '#f2f2f0'
typography:
  display:
    fontFamily: '''Archivo Black'', sans-serif'
    fontSize: clamp(56px,5.8vw,84px)
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: -.04em
  headline:
    fontFamily: '''Archivo Black'', sans-serif'
    fontSize: clamp(32px,3.6vw,52px)
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -.035em
  title:
    fontFamily: '''Archivo Black'', sans-serif'
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -.035em
  body:
    fontFamily: Manrope, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Manrope, sans-serif
    fontSize: 14px
    fontWeight: 800
rounded:
  square: '0'
spacing:
  gutter: clamp(22px,5.2vw,84px)
  section: 90px
  mobile-gutter: 22px
  mobile-section: 55px
  panel: 32px
  field: 12px
  choice-gap: 8px
components:
  button-primary:
    backgroundColor: '{colors.red}'
    textColor: '{colors.paper}'
    rounded: '{rounded.square}'
    padding: 17px 23px
  button-primary-hover:
    backgroundColor: '{colors.red-dark}'
  button-secondary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.square}'
    padding: 17px 23px
  story-field:
    backgroundColor: '{colors.soft}'
    textColor: '{colors.ink}'
    rounded: '{rounded.square}'
    padding: 12px
    width: 100%
  vibe-choice:
    padding: 8px 10px
    rounded: '{rounded.square}'
  vibe-choice-selected:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
  design-panel:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    padding: 32px
  next-step:
    backgroundColor: '{colors.soft}'
    padding: 20px
---

# Design System: BombWax

## Overview

**Creative North Star: "Bold BombWax studio"**

Bold BombWax studio puts personal expression into a crisp, high-contrast editorial world. Heavy geometric headlines, compact rectangular actions and generous white space give the irreverent voice room to land. Black stages make the original cyan ring artwork vivid; red carries emphasis and action.

The world is confident and informal, with real BombWax identity artwork grounding the personality. Flat surfaces and sharp edges keep attention on the design and the customer’s ideas. The concept gallery and local order preview are explicitly labeled as demonstrations.

**Key Characteristics:**
- Black, white and red with cyan confined to the source ring artwork.
- Heavy geometric display lettering paired with readable Manrope copy.
- Square actions, open sections and flat tonal contrast.
- Personal, creative and irreverent voice with explicit demo disclosures.

## Colors

The primary red is assertive; neutral surfaces give both the voice and ring artwork contrast. The frontmatter records the reused CSS custom properties without introducing a new palette.

### Primary
- **Studio Red** (`red`): primary buttons, headline emphasis, the manifesto strip and the design section.
- **Deep Studio Red** (`red-dark`): primary-button hover.

### Neutral
- **Studio Ink** (`ink`): body text, dark image stage, footer and selected choices.
- **Paper White** (`paper`): default canvas, light text on dark surfaces and form panel.
- **Quiet Gray** (`muted`): supporting copy and form guidance.
- **Divider Gray** (`line`): fine section and disclosure boundaries.
- **Soft Paper** (`soft`): process background, textarea and next-step inset.

**The Artwork Color Rule.** Cyan belongs to the real ring artwork; interface emphasis stays red.

## Typography

**Display Font:** self-hosted Archivo Black, with sans-serif fallback.
**Body Font:** self-hosted Manrope, with sans-serif fallback.

Archivo Black supplies compact, emphatic silhouettes. Manrope carries navigation, prose, field labels and helper text. The hierarchy uses observed fluid sizes rather than a claimed mathematical scale.

- **Display:** hero statements use the display token; at the medium breakpoint the headline is 60px, and on mobile it becomes `clamp(45px,11vw,66px)` with unit line height.
- **Headline:** editorial section headings use the headline token. The red design section has a larger local heading treatment.
- **Title:** process titles use the title token; the form heading has a local 25px treatment.
- **Body:** paragraphs use the body token, with a general maximum measure of 68ch. Supporting sections and mobile copy step down as recorded in the stylesheet.
- **Label:** bold Manrope labels establish form and navigation hierarchy. Helper text remains separate, smaller and quieter.

## Layout

An open editorial grid uses a fluid outer gutter, generous section spacing, and alternating white, soft and dark/red regions. The desktop hero uses `1.06fr 1fr`; story and design sections use two columns, process steps use three. This is a sectional layout, not a repeating card dashboard.

At 1000px and below, gaps and panel padding tighten and vibe choices form one column. At 700px and below, the main sections stack, outer padding becomes the mobile-gutter token, and regular section padding becomes the mobile-section token. The mobile vibe group returns to two columns; gallery captions retain three columns beneath a fully contained 2:1 image. Navigation retains its primary action while the other two links hide. At 1600px and above the body is capped at 1800px and centered.

## Elevation & Depth

No box shadows are used. Depth comes from large tonal regions, thin dividing strokes and artwork against the dark stage. The form panel is a flat white inset against red, and its next-step content is a soft-paper inset. Do not infer raised-card elevation from these contrast changes.

## Shapes

Buttons, inputs, panels and option tiles have square corners. Thin rules divide editorial content. The concept disclosure has a slight rotation, while the ring artwork rotates within a clipped inspection window; these are local gestures rather than a universal angled-container rule. Icons are authored inline SVG strokes with rounded caps and joins.

## Components

### Buttons

Compact and confident. Primary actions use Studio Red and Paper White; secondary actions use Studio Ink and white. Both use the frontmatter padding and square corners, bold 15px Manrope and a 24px icon gap. Hover darkens the primary or lightens the secondary to the observed charcoal. Background and color transitions last 0.2s. Keyboard focus uses a 3px red outline with 5px offset. Disabled buttons halve opacity and show a not-allowed cursor. Mobile hero and full-width form actions have local sizing adjustments.

### Choice Tiles

Rectangular radio labels form a compact grid. A thin gray border surrounds each choice; selected options invert to ink and white. The native input remains operable and its focus is reflected on the visible tile with a red outline. These are selection controls rather than decorative tags.

### Cards / Containers

The design panel is a square white container with the panel padding token, reducing to 24px at the medium breakpoint and 24px 18px on mobile. The next-step inset uses soft paper and 20px padding. Neither has a shadow. Most content sits in open sections instead of cards.

### Inputs / Fields

The story textarea uses soft paper, a thin gray border, square corners and the field padding token. It is vertically resizable, at least 105px high, with a red caret and visible global focus ring. A visible optional label, helper text and live character count support it. No custom error presentation is implemented; do not invent one as an incumbent rule.

### Navigation

The header uses bold 14px Manrope and spacious horizontal gaps. Links underline on hover; the primary navigation action carries a red SVG arrow. Mobile retains that action in a compact header. Focus treatment follows the global red outline.

### Ring Inspection Controls

A bordered two-part control sits on the dark image stage. The selected button is white with ink text; hover uses dark gray and white. Buttons expose `aria-pressed`, have at least 44px height and use a white focus outline on the dark stage. JavaScript toggles full/detail framing, animating the image transform over 0.75s with the custom ease. Controls stay hidden until JavaScript enables them.

### FAQ Disclosures

Native details/summary rows use fine horizontal separators, bold text and an inline SVG plus. Opening a row hides its vertical stroke to form a minus. Summary hover uses red and keyboard focus follows the global outline. Body copy stays within the row with modest inset spacing.

### Local Brief Preview

The form swaps to a brief summary on submit and moves focus to its heading. Returning restores the form and focuses the textarea. User text is inserted as text, and no order, payment or storage is performed. Reduced-motion preference removes transitions and smooth scrolling across the interface.

## Do's and Don'ts

### Do:
- Do preserve the original BombWax logo, ring sample and swallow artwork.
- Do use red for intentional emphasis and primary actions.
- Do retain visible keyboard focus and reduced-motion behavior.
- Do keep generated concepts labeled and the local brief flow visibly identified as a demo.

### Don’t:
- Don’t treat the cyan artwork color as a general interface accent.
- Don’t turn the demo into a claim that an order or payment was submitted.
- Don’t crop away the concept triptych on narrow screens.
- Don’t replace authored SVG interface icons with text glyphs.
