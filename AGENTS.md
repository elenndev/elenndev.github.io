# Portfolio agent instructions

Elenndev's Portuguese-language personal portfolio, published at https://elenndev.github.io. This is a client-side React 19 / TypeScript app using Create React App (`react-scripts` 5), Tailwind CSS 3, and local portfolio data; it is not a Next.js app or backend service.

# Agents
Using the mcp cli-agent-bridge to call antigravity agent, use it for any task related to design analysis, image, UI. Use this agent skill 'ui-spec-from-screenshot' when needed analyze an image and generate a structure, implementation-ready design specification, 

## Dev environment

- Use npm with the committed `package-lock.json` (lockfile version 3); dependency setup: `npm ci`.
- No Node version is pinned in the repository. TypeScript uses strict checking, relative imports, and the `react-jsx` transform (`tsconfig.json`).
- `npm start` runs the development server at http://localhost:3000, with reload and lint diagnostics.
- No application environment-variable references or custom CI workflows were found. The README is stock CRA documentation, not an architecture guide.

## Build, test, and deploy

- `npm run build`: production bundle in `build/`, including CRA's TypeScript and ESLint checks. Verified to succeed with existing `eqeqeq` warnings in `src/components/GraphNav.tsx`.
- `npm test`: CRA/Jest interactive watch runner.
- `CI=true npm test -- --watchAll=false`: verified noninteractive invocation; currently exits 1 because there are no tests. `src/setupTests.ts` loads `@testing-library/jest-dom`; Jest discovers `__tests__` and `*.test.*` / `*.spec.*` files under `src`.
- No standalone lint or formatting script exists. ESLint extends `react-app` and `react-app/jest` in `package.json`.
- `npm run deploy`: publishes `build/` through `gh-pages -d build`; the `predeploy` script first runs `npm run build`. This writes to the remote deployment, not just local output.
- `build/` and `node_modules/` are ignored generated directories, not source files.

## Active code paths

- `src/index.tsx` mounts the named `App` export from `src/App.tsx` inside React StrictMode and imports `src/index.css`.
- `App.tsx` owns section state and wheel/touch navigation; it renders `GraphNav`, `CircleRing`, and `components/ui/SectionContent`.
- Keep section identifiers `sobre`, `experiencia`, and `projetos` aligned between `App.tsx`, `GraphNav.tsx`, and `ui/SectionContent.tsx`. `cv` is a download link, not a content section.
- `src/data/index.ts` defines the active `IExperience` / `IProject` interfaces and portfolio arrays. About text and stack labels live in `ui/SectionContent.tsx`.
- `ui/SectionContent.tsx` switches between section content and the selected project's `ui/ProjectDetail.tsx`; leaving projects clears the selection.
- Images are imported from `src/projectsMidia/`; the CV PDF is imported by `GraphNav.tsx` from `src/assets/`. PDF imports are declared in `src/global.d.ts`.
- `public/index.html` is the HTML shell; `public/manifest.json` and `public/robots.txt` are static metadata.

## Observed conventions

- Active UI components use PascalCase `.tsx` filenames, function components, typed `*Props` interfaces, and mostly default exports. `App` is a named-export exception.
- Type-only imports use `import type` or inline `type` specifiers. Domain interfaces use names such as `IProject` and `IExperience`.
- Current UI files mostly use double quotes, semicolons, and two-space indentation; CRA bootstrap files retain single quotes. Match the touched file rather than reformatting unrelated files.
- Styling combines Tailwind utility strings, responsive `md:` / `lg:` variants, and custom classes in `src/index.css`. `src/utils/cn.ts` combines `clsx` with `tailwind-merge` for conditional class strings.
- Preserve Portuguese UI copy and accents. Project link names are typed as `GitHub`, `Figma`, or `Deploy`; `ui/LinksIcons.tsx` maps them to icons.

## Pitfalls

- Older parallel implementations remain in `components/Projects/`, `components/Experiences/`, `src/projets.ts` (spelling intentional), and `src/experience.ts`. The current `App` uses `components/ui/` and `src/data/index.ts`; editing the older data does not update the rendered portfolio.
- `src/hooks/useGsap.ts` and `useScrollNavigation.ts` are not used by the current `App`. Its live scroll behavior is implemented directly in `App.tsx`.
- Tailwind's theme extension and plugin list are empty. Semantic class names such as `bg-background` are not automatically generated merely because matching CSS variables exist; check `src/index.css` and the rendered result. That file already contains manual utility fallbacks such as `.w-22` and `.h-22`.
- Google Fonts are loaded through CSS imports in `src/index.css`; offline rendering may use fallback fonts.
