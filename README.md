# Python in Plain Sight

A personal Python study website built with Next.js App Router and TypeScript. The English and Russian lessons, reference notes, and guided projects are bundled with the site.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run build` followed by `npm start` to run the production build.

The browser editor loads Pyodide into a Web Worker on the first run. The runtime CDN and Harvard’s tutorial players require internet access. Written lessons, notes, and example source remain available if a player cannot load.

The EN / RU switch remembers your choice in the browser. Both languages share the same lesson links and study history, including bookmarks, code drafts, and personal notes. Export or import it from the footer. Keep exported study files outside the repository.

The list illustration loads WebGL when it comes into view. If WebGL is unavailable, an HTML diagram keeps the labels and controls available.
