# Hipercub (cube4alt)

An early prototype of a hypercube (4D cube) page — "Hipercub" is Romanian for "hypercube". It is a small static site with no dependencies: `index.html`, `script.js`, and `style.css`.

In its current state the script renders one hyperface placeholder — three rows of 27 `*` characters — and builds a `solved` state array of 8 columns × 27 squares (the eight hyperfaces of a 3 × 3 × 3 × 3 puzzle, 27 stickers each) that is not yet drawn or made interactive. There are no controls or moves yet; for the developed version of the idea, see the `cube4d` repository.

## Running it

Open `index.html` directly in a browser, or serve the repository:

```sh
python3 -m http.server 8000
```

Then use `http://localhost:8000/`. The empty `.nojekyll` file indicates the site is set up to be served as-is by GitHub Pages.
