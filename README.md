# FluentAct project page

A static, responsive academic project page for FluentAct.

- Website: https://shuobao214.github.io/FluentAct/
- Personal homepage: https://shuobao214.github.io/

Open `index.html`, or serve this directory with `python -m http.server 8765`. No build step, package installation, backend, external font service, analytics, or CDN is required.

## Editing

- `index.html`: publication title, verified author/affiliation block, narrative, selected results, video labels, and citation.
- `static/css/fluentact.css`: local responsive styles.
- `static/js/fluentact.js`: accessible figure dialog, optional citation-copy control, navigation highlighting, and one-video-at-a-time playback.
- `static/images/`: original manuscript figures plus WebP display copies, video posters, favicon.
- `static/videos/`: three web-ready MP4 demonstrations. Videos use native controls and load only when requested; none autoplay.

The `paper-resources` row links to the author-provided manuscript and supplement in `static/papers/`, and to the demonstration videos. The current manuscript is the submission version. Replace these PDFs with the public author version when ready. arXiv and Code remain clearly marked as coming soon until their actual public URLs are available; this website repository is not the research implementation. The visible `@misc` entry cites the project page; update it when a public paper record is available.

## Deployment

Pushing to `main` triggers the included GitHub Pages workflow. The publication entry linking to this page is maintained in `content/publications.bib` of the separate `shuobao214.github.io` repository. This website repository contains neither the research implementation nor model weights.

## Provenance and licenses

Adapted from [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template), itself based on [Nerfies](https://nerfies.github.io/). The page structure is adapted, and FluentAct-specific HTML, layout, styling, and progressive enhancements replace the example content. Attribution is retained in the visible footer.

Template and website modifications are distributed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This statement covers the website template and its modifications; it does not grant a license to research code, models, datasets, paper files, or other research materials.

The bundled `static/css/bulma.min.css` is Bulma v0.9.1 by Jeremy Thomas, distributed under the MIT license; its original header is retained. See `THIRD_PARTY_NOTICES.md` for the MIT text.

Original manuscript figures have been reused without changing their labels. The WebP display versions and video posters are derived from supplied assets. Video files are copied from the prepared website asset bundle.
