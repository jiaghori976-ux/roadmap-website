# Raah e Mustaqbil — Design Direction

## Three stylistic approaches

### Theme Name: Civic Editorial
Very light, warm, and typographic; feels like a trustworthy national career publication with a modern South Asian point of view.

**Probability:** 0.03

### Theme Name: Future Greenhouse
A bright, optimistic interface built around emerald signals, soft organic forms, and a sense of learning in progress.

**Probability:** 0.08

### Theme Name: Field Notes
A tactile, high-contrast career field guide with annotated lines, stamps, and utility-first navigation.

**Probability:** 0.06

## Chosen approach: Civic Editorial

### Design Movement
Contemporary editorial design rooted in Swiss International Typographic Style, softened by Pakistani civic wayfinding and warm paper textures.

### Core Principles
1. Make direction visible: every section should help a student understand what to do next.
2. Use asymmetry with purpose: editorial columns, side notes, and offsets create a guided reading rhythm instead of a generic centered stack.
3. Pair institutional trust with human warmth: charcoal typography, emerald signals, ivory surfaces, and restrained gold details.
4. Make utility feel considered: buttons, filters, FAQ answers, and contact actions should feel like tools, not decoration.

### Color Philosophy
Emerald green (#059669) is the ownable signal color: active, hopeful, and connected to Pakistan’s national identity without relying on cliché flag treatments. Ivory (#FBF9F4) creates a calm paper-like reading surface, charcoal (#1F2A2A) carries authority and long-form legibility, and muted gold (#D9A441) marks rare moments of progress or recognition. White remains the breathing space between decisions.

### Layout Paradigm
Use an asymmetric editorial frame: a narrow left rail for labels and section numbers, a wide reading column for the core message, and staggered cards/notes that shift horizontally across the page. Large hero copy sits beside a visual path; supporting sections use split compositions and offset panels rather than identical centered cards.

### Signature Elements
- A thin emerald route-line motif with numbered waypoints for “the next step.”
- Ivory paper panels with hairline charcoal borders, small uppercase metadata, and a subtle grain texture.
- A compact “Raah note” label system that behaves like editorial marginalia for guidance and reassurance.

### Interaction Philosophy
Interactions should reduce uncertainty. Hover states reveal the next action, filters clarify choices, FAQ responses answer in plain language, and contact buttons stay one tap away. Motion is short, directional, and informative rather than ornamental.

### Animation
Use a 180–240ms cubic-bezier ease-out for hover and focus states. Stagger initial page sections by 50ms when motion is available; animate only opacity and translateY/translateX. Route-line waypoints may draw in once on page load, but never loop. Cards should lift 3px on hover with a soft shadow, and buttons should compress to 97% on press. Respect prefers-reduced-motion by disabling entrance and decorative line motion.

### Typography System
Use Fraunces for display headlines, leaning into its editorial warmth, and DM Sans for interface copy and labels. H1 is large and tight with a slight negative tracking; section heads use medium-weight Fraunces; labels are DM Sans uppercase with generous tracking; body copy is DM Sans at 16–18px with 1.65 line-height.

### Brand Essence
Raah e Mustaqbil is a practical career compass for Pakistani students and early professionals, turning scattered opportunities into a clearer next move.

**Personality:** Grounded, encouraging, discerning.

### Brand Voice
Headlines are direct and forward-looking. CTAs use verbs that reduce friction. Microcopy is warm, specific, and never overpromises.

Example headline: “Your next opportunity has a route.”

Example CTA: “Find my next step”

### Wordmark & Logo
A compact “R” route-mark: two emerald strokes forming an open upward path, with a charcoal dot as the traveler at its starting point. The wordmark uses a custom-connected ligature between “Raah” and “Mustaqbil,” paired with a small Urdu-inspired baseline notch.

### Signature Brand Color
Emerald Route — #059669.

### File-level reminder
This direction must remain visible in every component: editorial asymmetry, warm ivory surfaces, emerald wayfinding signals, Fraunces + DM Sans, thin route-line motifs, and copy that always answers “what next?”
