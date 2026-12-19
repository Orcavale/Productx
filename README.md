# ProductX website

ProductX's static marketing site is built with Astro and Tailwind CSS v4.

## Development

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

Tailwind is integrated through `@tailwindcss/vite` in `astro.config.mjs`. The project intentionally has no Tailwind configuration file.

## Project layout

- `src/pages/` contains the home, About, Blog index and dynamic article routes.
- `src/components/` contains shared page components.
- `src/content/blog/` contains article content and metadata.
- `src/data/` contains structured page data, including service cards.
- `src/scripts/` contains browser-only behavior such as the mobile header.
- `src/styles/global.css` imports Tailwind, defines the design tokens and loads component/page stylesheets.
- `src/styles/components/` and `src/styles/pages/` keep styles separated by responsibility.

Add or update design tokens in the global CSS `@theme` block. Use Tailwind utilities in markup or `@apply` in the focused component and page stylesheets for repeated patterns.

## Framework documentation

- [Astro styling](https://docs.astro.build/en/guides/styling/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
