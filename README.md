# VirEmb-web

[Read the report on GitHub Pages](https://bi-xuan.github.io/VirEmb-web/)

English reports for T1 heart expression forecasting and T2 whole-embryo interpolation in the Virtual Embryo Challenge 2026. The book follows [Bruno Rodrigues' Quarto template](https://github.com/b-rodrigues/rap4mads_2026), with Flatly and Solar themes, chapter navigation and local search.

## Local preview

Run these commands from this repository with Quarto installed (tested with 1.3.450).

```sh
quarto render
python3 -m http.server 4173 --bind 127.0.0.1 --directory _book
```

Open [the local report](http://127.0.0.1:4173/). For live editing, use `quarto preview` on another port. The generated `_book/` directory is ignored. All scripts, figures, styles and formulas are served locally. Search needs HTTP, and equations use native MathML.

## Publishing

The `main` branch contains the Quarto sources. GitHub Pages serves the rendered site from the root of `gh-pages`. To publish an update after reviewing it locally, run `quarto publish gh-pages` from the project directory.

## T1 sources

The six `t1-*.qmd` chapters and the `_t1-priors.qmd` section included in Proposed method adapt the [December 30 technical report](https://github.com/Bi-xuan/VirEmb/blob/0cc83ad77a112f655bb2b4af311a478782761e27/studies/T1/report/t1_technical_report.pdf) and the [t1-archive branch](https://github.com/Bi-xuan/VirEmb/tree/t1-archive) at `0cc83ad`. The T1 scoring note documents the difference between the PDF and the archived scorer. No training or submission matrices are required to build either report.

## Editing

The chapter order lives in `_quarto.yml`. Edit the corresponding `.qmd` files and render again. The shared overview uses `t1-scores.js` to compare the four T1 skills and has a rotatable comparison of two E7.75 predictions. It loads the centered, rotated coordinates in `img/cloud-data.js`. The static comparison in Chapter 11 uses the same projection.

Figure inputs are included, so rendering requires no training data. To refresh the point clouds from the original pair of H5AD submissions, install NumPy and h5py in your Python environment and run `python scripts/figures.py /path/to/Submission/T2/embryo`. The script checks matching rows, gene panels and expression values and exports coordinates and highlighting only. The source H5AD files remain outside this repository.

The ChronoTILE figure is reproduced from [Demetci et al. (2026), Figure 1](https://openreview.net/forum?id=enjO6tMfue) and credited in the References chapter.
