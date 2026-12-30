# VirEmb-web

[Read the report on GitHub Pages](https://bi-xuan.github.io/VirEmb-web/)

English technical report for T2 Embryo Interpolation, Virtual Embryo Challenge 2026. The book follows [Bruno Rodrigues' Quarto template](https://github.com/b-rodrigues/rap4mads_2026), with Flatly and Solar themes, chapter navigation and local search.

## Local preview

Run these commands from this repository with Quarto installed (tested with 1.3.450).

```sh
quarto render
python3 -m http.server 4173 --bind 127.0.0.1 --directory _book
```

Open [the local report](http://127.0.0.1:4173/). For live editing, use `quarto preview` on another port. The generated `_book/` directory is ignored. All scripts, figures, styles and formulas are served locally. Search needs HTTP, and equations use native MathML.

## Publishing

The `main` branch contains the Quarto sources. GitHub Pages serves the rendered site from the root of `gh-pages`. To publish an update after reviewing it locally, run `quarto publish gh-pages` from the project directory.

## Editing

The chapter order lives in `_quarto.yml`. Edit the corresponding `.qmd` files and render again. The homepage has a rotatable comparison of two E7.75 predictions. It loads the centered, rotated coordinates in `img/cloud-data.js`. The static comparison in Chapter 5 uses the same projection.

Figure inputs are included, so rendering requires no training data. To refresh the point clouds from the original pair of H5AD submissions, install NumPy and h5py in your Python environment and run `python scripts/figures.py /path/to/Submission/T2/embryo`. The script checks matching rows, gene panels and expression values and exports coordinates and highlighting only. The source H5AD files remain outside this repository.

The ChronoTILE figure is reproduced from [Demetci et al. (2026), Figure 1](https://openreview.net/forum?id=enjO6tMfue) and credited in Chapter 3.
