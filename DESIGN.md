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
- Spacing: 4px base; 24px content stacks; fluid 32–72px horizontal gutters and 28–80px outer insets; max shell width 1680px.

## Typography
- JetBrains Mono for body, controls and metadata; local monospace fallback when fonts are unavailable.
- VT323 for the large personal wordmark and selected display labels only.
- Body 14px desktop / 13px mobile at 1.8 line-height; secondary labels 10–12px, uppercase with tracked letters; display wordmark fluid 64–108px.
- Keep long text at a comfortable 65–75 character measure. Preserve accents and original factual copy.

## Structure
1. Utility header: personal identifier, portfolio label, accessible square theme button.
2. Desktop workspace: inspo6-inspired orbital composition, with a centered identity band above a three-column grid. A 240–360px radar/navigation hub anchors the middle; text and cards occupy flanking tracks with fluid gutters rather than one crowded pane.
3. Left flank: indexed section heading and original prose, then first experience or first two projects. Right flank: technologies, remaining experiences or remaining projects. Offset the left by 52px and right by 76px for a deliberate editorial rhythm; do not stretch the prose across the viewport.
4. Central figure: concentric radar with circular type, connected graph spine, three section buttons and independent CV download. Project detail retains the same figure, with title/image on the left and description/features/links on the right.
5. Footer: current section index and accessible next/previous control.

## Interaction and accessibility
- Dark/light themes initialize from saved preference, then system preference; default dark if system detection is unavailable. Save explicit changes; tolerate unavailable browser storage.
- Graph nodes are native buttons with aria-current for the active section. CV remains a download link, never a content section.
- Project cards are native buttons; support keyboard activation, visible focus and the existing back/details flow.
- Keep current wheel/touch boundary navigation. Do not require gestures: visible buttons always provide the same navigation.
- Respect prefers-reduced-motion. Texture is decorative, static and pointer-events:none.

## Responsive rules
- Under 768px: identity then compact horizontal graph, followed by content. Hide the large radar to avoid consuming the first screen; keep every section and CV reachable.
- 768–1023px: centered identity above a horizontal hub (180px radar beside a two-column navigation graph). Two equal content tracks below share a baseline, with a 40px gutter and 36px outer insets. Hide decorative Roman prefixes at compact breakpoints so rearranged zones do not imply an incorrect reading order.
- From 1024px: vertical graph below the central radar, with flanking content clear of the hub. No overlay positioning for content. Section wrappers use display:contents; the skip link targets the boxed, focusable section heading.
- Cards wrap within available width; no fixed minimum widths that overflow a 320px viewport.
- Theme toggle, graph buttons and footer control have at least 44px touch targets.

## First implementation acceptance checks
- Production build and TypeScript validation succeed.
- Tests exercise theme switching/persistence, graph selection and keyboard-accessible project details.
- Browser checks cover desktop and mobile widths, both themes, no horizontal overflow and the project/back flow.
- No deployment, git operations or modifications to portfolio facts/data.

## inspo6 composition update
- Antigravity analyzed `.local/inspos/inspo6.jpg` with its screenshot-spec workflow. Observed: central framed figure, indexed monospace text on four sides, narrow measures and generous negative space. The proposed responsive breakpoints are adaptations, not properties observed in the single reference image.
- Keep the existing radar rather than importing the reference artwork or copying its literal black/white colors. Put the identity above, narrative left, tools/cards right, with graph nodes descending beneath the figure.
- Verify 320/390/768/1024/1440px in both themes: no horizontal overflow, three distinct non-overlapping tracks on desktop, two content tracks on medium, stacked mobile order, and every card retained exactly once. Native Enter must still open projects and return to the list.
