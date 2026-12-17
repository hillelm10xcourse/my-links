# הקישורים שלי

A personal links page in Hebrew, built with plain HTML, CSS and JavaScript. It has search, category filters, copy buttons and a dark mode. The links are mock data.

## Run

You need Node.js. The first time, install the local server:

```sh
npm install
```

Then start it:

```sh
npm start
```

Open the address shown in the terminal (usually http://localhost:3000). Press `Ctrl+C` to stop.

Opening `index.html` by double-clicking does not work, because browsers block JavaScript modules on `file://` pages.

## Files

- `index.html`: the page
- `style.css`: all the styles; change the main color in `--accent`
- `src/app.js`: cards, search, filters, copy and dark mode
- `src/data/links.js`: the mock links and `getLinks()`
