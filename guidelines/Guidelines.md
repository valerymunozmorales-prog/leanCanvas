# Lean Canvas Educational Platform — Design Guidelines

## Aesthetic Stance
**Minimalist educational** — Clean, professional interface with strategic use of whitespace to enhance learning. Think of Apple's product pages meets modern educational platforms. One primary accent color for interactive elements, tight typography hierarchy, and breathing room around content blocks.

## Typography
- **Display (Headings):** Inter — clean neo-grotesque sans with excellent readability at all sizes
- **Body (Text):** Inter — maintaining consistency for educational clarity
- **Mono (Code/Labels):** JetBrains Mono — for metrics, data, and structural labels

## Color Palette
- **Background:** Warm cream (#FAF8F5) — softer than pure white, reduces eye strain for long reading sessions
- **Foreground:** Deep charcoal (#1A1A1A) — high contrast for readability
- **Primary:** Vibrant teal (#0D9488) — conveys innovation and growth, strong enough for CTAs
- **Accent:** Warm amber (#F59E0B) — highlights important educational moments
- **Card:** Pure white (#FFFFFF) — provides depth against cream background
- **Borders:** Subtle gray (#E5E5E5) — hairline rules for organization without visual noise

## Layout Principles
- Generous whitespace between sections (96-128px vertical spacing)
- Asymmetric grid where appropriate — avoid rigid equal columns
- Content max-width: 1280px for optimal reading
- Card-based modular design for the 9 Lean Canvas blocks
- Sticky navigation for easy section jumping

## Interactive Elements
- Modal dialogs for detailed block explanations
- Hover states with subtle scale transforms (1.02) and shadow elevation
- Smooth transitions (200-300ms ease-out)
- Interactive cards that expand on click
- Progress indicators for step-by-step sections

## Imagery
- Use Unsplash photos related to entrepreneurship, planning, innovation
- Illustrations should be simple line drawings or abstract shapes
- Icons from lucide-react in teal primary color

## Responsive Behavior
- Desktop: multi-column grid for the 9 blocks (3×3)
- Tablet: 2-column adaptation
- Mobile: single column stack with full-width cards

## Accessibility
- All text meets WCAG AA contrast requirements
- Focus states clearly visible with ring offset
- Interactive elements minimum 44×44px touch targets
- Semantic HTML for screen readers
