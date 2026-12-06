# Marc Santiago Portfolio

A static portfolio website built from the supplied design references. It includes a home page, three project pages, local optimized gallery images, and an interactive carousel with all 33 posters from `Graphic Poster.zip`.

## Open the site

Open `index.html` in a modern browser. No build step or server is required. The fonts load from Google Fonts when the browser is online; the site falls back to system fonts otherwise.

## Pages

- `index.html` — portfolio, about, selected projects, and contact links
- `models.html` — 3D model gallery
- `photography.html` — photography gallery
- `graphic-design.html` — product design and poster carousel

The poster images and reference crops are stored in `assets/` and are served locally with the site. The photography page uses the 11 supplied photos, with embedded orientation corrected and each image kept at its original aspect ratio. JPEGs are exported at up to 3000 pixels on the long edge for a sharp, web-friendly gallery.

## Deploy with GitHub and Vercel

1. Extract the ZIP so `index.html`, `styles.css`, and the other site files are at the repository root.
2. Push those extracted files and the `assets/` folder to a GitHub repository. Do not upload the ZIP as the only repository file; Vercel needs the extracted site files.
3. In Vercel, import that GitHub repository. Choose the **Other** framework preset, leave the build and install commands empty, and set the output directory to `.`.

The site is static HTML, CSS, JavaScript, and local images, so it needs no build step or package installation.
