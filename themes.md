# MealWise Theme Guide

This file is the design reference for the prototype. New text styling and color choices should map back to these tokens so the homepage stays visually consistent.

## Fonts

### `--font-body`
- `Space Grotesk`, sans-serif
- Use for: body copy, buttons, labels, navigation, cards, and interface text

### `--font-display`
- `Fraunces`, serif
- Use for: the MealWise wordmark, large headings, section titles, and standout numeric or hero text

## Colors

### `--color-bg-cream`
- `#f6efe4`
- Primary page background

### `--color-bg-cream-deep`
- `#ead8ba`
- Deeper cream accent for soft background depth

### `--color-surface`
- `rgba(255, 250, 242, 0.88)`
- Main translucent card background

### `--color-surface-strong`
- `#fffaf3`
- Stronger light surface for buttons and elevated panels

### `--color-surface-dark-green`
- `#213128`
- Dark dashboard accent and sidebar/callout base color

### `--color-text-primary`
- `#1d241f`
- Default dark text

### `--color-text-muted`
- `#5c665f`
- Secondary/supporting text on light backgrounds

### `--color-line-soft`
- `rgba(46, 58, 48, 0.12)`
- Borders, dividers, and subtle UI outlines

### `--color-accent-orange`
- `#e28b2f`
- Main accent color for highlights and interactive emphasis

### `--color-accent-orange-deep`
- `#bb5f26`
- Stronger orange for tags, headings, and higher-contrast accents

### `--color-accent-orange-soft`
- `rgba(226, 139, 47, 0.14)`
- Soft orange chip and background tint

### `--color-accent-orange-callout`
- `#f0b063`
- Warm orange text for dark green dashboard callouts like “Today’s Insights”

### `--color-accent-cream-bright`
- `#fff4df`
- Bright cream for primary text on dark green panels

### `--color-accent-cream-warm`
- `#ffd6a2`
- Warm cream for secondary text on dark green panels

### `--color-accent-leaf`
- `#708b4f`
- Secondary green accent for healthy/food-oriented status styling

### `--color-accent-leaf-soft`
- `rgba(112, 139, 79, 0.16)`
- Soft green background tint for tags and status indicators

### `--color-danger-soft`
- `rgba(164, 70, 44, 0.12)`
- Soft warning tint for high crowd or caution states

## Usage Notes

- On light backgrounds, default to `--color-text-primary` and `--color-text-muted`.
- On dark green panels, use `--color-accent-orange-callout`, `--color-accent-cream-bright`, and `--color-accent-cream-warm` instead of muted gray text.
- Prefer orange for emphasis, leaf green for food/health context, and cream for readability and warmth.
