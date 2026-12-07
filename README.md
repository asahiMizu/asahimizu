# Portfolio

Static portfolio (HTML, CSS, vanilla JS) ready for GitHub Pages.

## Structure

```
index.html        Page skeleton
css/style.css     Theme tokens (:root) and styles
js/main.js        Content data (PORTFOLIO) and rendering
assets/images/    Project screenshots
assets/icons/     Favicon and icons
documents/CV.pdf  Downloadable CV
```

## Edit content

All content lives in the `PORTFOLIO` object at the top of `js/main.js`.

Add a project by appending an object to `PORTFOLIO.projects`:

```js
{
  title: "Name",
  category: "Web",
  summary: "One sentence.",
  highlights: ["Detail one", "Detail two"],
  stack: ["Python"],
  image: "assets/images/name.png",
  links: [{ label: "GitHub", url: "https://github.com/user/repo" }]
}
```

`image`, `highlights`, `stack` and `links` are optional. Category filters are generated from the `category` values.

Replace the `"#"` URLs in `contact` and `links` with your real profiles.

## Theme

Change the colors in the `:root` block of `css/style.css`.

## Deploy

1. Push the `portfolio/` contents to a GitHub repository.
2. Settings → Pages → Deploy from branch → `main` / root.
