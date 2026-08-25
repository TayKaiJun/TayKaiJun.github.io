# Kai Jun Tay — Personal Portfolio

A one-page portfolio for my systems engineering work, car projects, cooking,
and side projects. Built with React, TypeScript, and Vite; deployed with GitHub
Pages.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Changes under `src/` refresh automatically.

## Production build

```bash
npm run build
npm run preview
```

The static site is generated in `dist/`.

## Editing the portfolio

- Update experience and interest cards in `src/App.tsx`.
- Update colors, layout, and responsive behavior in `src/styles.css`.
- Put photos and downloadable files in `public/`.
- Update the browser title and search description in `index.html`.

## Deploying with GitHub Pages

1. Push the repository to GitHub using `main` as the default branch.
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push a commit to `main`, or run the workflow manually from the **Actions** tab.

The included workflow builds and publishes the site automatically. It supports
both a repository site (`username.github.io/repository`) and a user site
(`username.github.io`).
