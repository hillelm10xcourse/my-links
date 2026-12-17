# Project rules

A personal links page in Hebrew (`lang="he"`, `dir="rtl"`), published under a sub-path on GitHub Pages.

- **Plain files:** HTML, CSS and JavaScript only. No framework, no build step, no new npm packages.
- **Relative paths:** start paths to project files with `./` or `../`, never `/`. A path that starts with `/` breaks under the sub-path.
- **Data only through `getLinks()`:** code outside `src/data/links.js` must not import `mockLinks` or contain links of its own. `getLinks()` is async because a server will replace the mock data later.
- **Styles:** all styles go in `style.css`. The main color is `--accent`. Check every change in light and dark themes.
- **Phone layout:** at a width of 360px the page must not scroll sideways; long text must wrap.
- **Mock label:** keep "נתוני דמה" visible next to the title while the data is mock.

Run the page with `npm start`.
