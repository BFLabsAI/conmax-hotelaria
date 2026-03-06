# Repository Guidelines

## Project Structure & Module Organization
This repository currently contains a single Vite + React + TypeScript app in `web/`. Application entry points live in `web/src/main.tsx` and `web/src/App.tsx`. Reusable UI sections are organized under `web/src/components/` with paired `ComponentName.tsx` and `ComponentName.css` files. Static assets belong in `web/public/` or `web/src/assets/`. Use `reference-design/` as source material only; do not treat it as runtime code.

## Build, Test, and Development Commands
Run commands from `web/`.

- `npm install`: install project dependencies.
- `npm run dev`: start the Vite dev server with hot reload.
- `npm run build`: run TypeScript project checks and create a production build in `web/dist/`.
- `npm run preview`: serve the production build locally for verification.
- `npm run lint`: run ESLint across the app.

## Coding Style & Naming Conventions
Use TypeScript for all new source files. Follow the existing component pattern: PascalCase for React components (`HeroSection.tsx`), camelCase for variables and props, and matching CSS filenames per component. The current codebase uses 4-space indentation and semicolons in most component files; keep new component code consistent with that style. Prefer small presentational components and colocate component-specific styles beside the component. Linting is configured in `web/eslint.config.js` with `@eslint/js`, `typescript-eslint`, `react-hooks`, and `react-refresh`.

## Testing Guidelines
There is no test runner configured yet. Until one is added, treat `npm run lint` and `npm run build` as the minimum pre-PR validation. When introducing tests, place them alongside the component or in `web/src/__tests__/`, and use names like `ComponentName.test.tsx`.

## Commit & Pull Request Guidelines
Git history is not available in this workspace, so no repository-specific commit convention could be verified. Use short, imperative commit messages such as `Add contact section CTA spacing`. Keep commits focused. Pull requests should include a clear summary, screenshots or screen recordings for UI changes, local verification steps, and links to any related task or issue.

## Configuration Notes
Do not commit generated output such as `web/dist/` or local dependency directories. Keep environment-specific settings out of source unless they are intentionally shared through Vite configuration.
