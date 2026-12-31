# tjvalshtein.com

My portfolio: behavioral science and photography. Built with [Quarto](https://quarto.org), which comes with Positron.

## See it while you edit

Open this folder in Positron, open `index.qmd`, and click **Preview**. Pages refresh when you save.

## Change things

| To change | Edit |
|---|---|
| Homepage | `index.qmd` |
| About page | `behavioral-science/about.qmd` |
| A project | its file in `behavioral-science/works/`; its interactive part is in `assets/works/` |
| Round link icons | `tools/shortcodes.lua` (the `social` list) |
| Photography overview | `photography/index.qmd` |
| Publications | `behavioral-science/publications.yml` |
| Resume | `resume/resume.typ`, then run the command below |
| Teaching statement | replace `assets/TJValshtein-Teaching-Statement.pdf` (same file name) |
| Photo order and descriptions | `photos/captions.csv` (photos appear in the order listed) |
| Menu and footer | `_quarto.yml` |
| Links under a page title | `tools/shortcodes.lua` (the `SECTIONS` list) |
| Colors and type | `assets/theme.scss` |

**Add a project.** Copy a file in `behavioral-science/works/`, then change the text, the `group` and the `order` number. It joins the Selected Works page by itself. Keep the `order` numbers of a group together.

**Add photos.** In the Positron terminal:

```powershell
powershell -ExecutionPolicy Bypass -File tools/add-photos.ps1 -Category places -Source "D:\path\to\folder"
```

This resizes them, removes camera and location data, and adds rows to `photos/captions.csv` for you to describe. To remove a photo, delete its row, the file in `photos/<category>/`, and the one in `thumbs/`.

**Rebuild the resume PDF.** From R in Positron, or any terminal where `quarto` is available:

```powershell
quarto typst compile resume/resume.typ resume/TJValshtein-Resume.pdf
```

## Publish

Every push to `main` rebuilds the site through `.github/workflows/publish.yml`. One-time setup on GitHub: **Settings > Pages > Source > GitHub Actions**.

To use a custom domain, enter it under **Settings > Pages > Custom domain**, point the domain's DNS at GitHub Pages, and set `site-url` in `_quarto.yml`.

This repository is public. Keep client and employer material out of it.

## Rights

Photographs and text © Timothy J. Valshtein, all rights reserved. See `LICENSE`.
