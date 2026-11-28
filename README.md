# Python in Plain Sight

A personal Python study website built with Next.js App Router and TypeScript. The English course, reference notes, and guided projects are bundled with the site.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run build` followed by `npm start` to run the production build.

The browser editor loads Pyodide into a Web Worker on the first run. The runtime CDN and Harvard’s tutorial players require internet access. Written lessons, notes, and example source remain available if a player cannot load.

Study history lives in this browser’s local storage. Export or import it from the footer. Keep exported study files outside the repository.
