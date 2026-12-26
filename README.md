# NabuCAD product site

The product page for [NabuCAD](https://github.com/belteshazzar/NabuCAD), published at https://belteshazzar.github.io/NabuCAD-web/.

The hero demo is real: the engine from the app package (the release named in `package.json`, which carries the built core; releases up to 0.3.2 predate the rename from TemenCAD, so the package is still called `temencad`) runs in a web worker on the page and builds the example scripts, shown with the app's own viewer. The catalogue section reads the live `index.json` from the [catalogue site](https://belteshazzar.github.io/NabuCAD-catalog/).

```sh
npm install
npm run dev       # local preview
npm run build     # dist/
npm run og        # re-render public/og.png and public/hero.png from the demo examples (no browser needed)
```

Pushing to `main` builds and deploys with the workflow in `.github/workflows/deploy.yml`. Plain HTML, CSS and a little JavaScript; no framework, no tracking.
