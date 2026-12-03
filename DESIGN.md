# Portfolio design specification

## Direction
A personal console, not a simulated operating system. Use architectural rules, monospace typography, ample negative space and a connected section graph. Preserve Portuguese copy and the existing portfolio data and project-detail flow.

## Reference analysis
- Ellograph CF: readable humanist monospace, small technical annotations, thin rectangular outlines, offset swatch frames and dither patterns. Translate into console labels, framed technology cells and restrained stippling; do not reproduce its pure black/white palette.
- Michael Crawford: large quiet surfaces separated by stepped pixel edges, compact utility navigation and isolated accent cells. Translate into strong negative space and small square markers, not a busy full-screen pixel animation.
- Instagram / The Night Manager: an asymmetric two-column credits grid with hairline dividers and square vertices. Translate into structural panel borders, indexed rows and corner markers.
- The Content Architecture: warm paper contrasted with charcoal, editorial content beside concentric technical graphics. Its small reference resolution supports the broad composition, not precise text/font identification. Translate into a content pane and a dedicated radar/navigation pane.
- PARK (jpeg(1)): geometric lettering, a matte frame and edge-focused square dithering. Translate into a subtle dotted field around the navigation graphic; keep noise away from body copy.

Design analysis was also reviewed with the Antigravity agent using its screenshot-spec workflow. The rules in .local/AGENTS.override.md take precedence over reference colors and rounded shapes.

## Tokens
- Dark canvas: #1b1e22; surface: #22262b; ink: #e4e0d7; secondary ink: #a5a8ad; rule: #555b64.
- Light canvas: #eae7df; surface: #e0ddd5; ink: #25292f; secondary ink: #565d66; rule: #8b8d8f.
- Accent: raspberry, #ec6683 dark / #ac2949 light. Reserve for selected nodes, small markers and focus/hover states.
- No pure black/white in interface chrome. Preserve original project imagery.
- Zero border radius on rectangular controls/panels; circles are permitted for the radar.
- No drop shadows, gradients or glass effects. Separation comes from rules and tonal surfaces.
- Spacing: 4px base; 16–32px panel spacing; 24–48px container inset; max workspace width 1240px.

## Typography
- JetBrains Mono for body, controls and metadata; local monospace fallback when fonts are unavailable.
- VT323 for the large personal wordmark and selected display labels only.
- Body 14px desktop / 13px mobile at 1.8 line-height; secondary labels 10–12px, uppercase with tracked letters; display wordmark fluid 64–108px.
- Keep long text at a comfortable 65–75 character measure. Preserve accents and original factual copy.

## Structure
1. Utility header: personal identifier, portfolio label, accessible square theme button.
2. Desktop workspace: left content panel (approximately 65%) and right graph rail (approximately 35%), separated by a hairline rule.
3. Left panel: indexed identity header, role, active section label, existing section copy and cards. Use framed technology cells and structured experience/project panels.
4. Right panel: small navigation caption, large concentric radar with circular text, graph spine with square junctions, three section buttons and an independent CV download node.
5. Footer: current section index and accessible next/previous control.

## Interaction and accessibility
- Dark/light themes initialize from saved preference, then system preference; default dark if system detection is unavailable. Save explicit changes; tolerate unavailable browser storage.
- Graph nodes are native buttons with aria-current for the active section. CV remains a download link, never a content section.
- Project cards are native buttons; support keyboard activation, visible focus and the existing back/details flow.
- Keep current wheel/touch boundary navigation. Do not require gestures: visible buttons always provide the same navigation.
- Respect prefers-reduced-motion. Texture is decorative, static and pointer-events:none.

## Responsive rules
- Under 768px: identity then compact horizontal graph, followed by content. Hide the large radar to avoid consuming the first screen; keep every section and CV reachable.
- Desktop: vertical graph with a connected radar above it; sidebar does not overlap the content.
- Cards wrap within available width; no fixed minimum widths that overflow a 320px viewport.
- Theme toggle, graph buttons and footer control have at least 44px touch targets.

## First implementation acceptance checks
- Production build and TypeScript validation succeed.
- Tests exercise theme switching/persistence, graph selection and keyboard-accessible project details.
- Browser checks cover desktop and mobile widths, both themes, no horizontal overflow and the project/back flow.
- No deployment, git operations or modifications to portfolio facts/data.
