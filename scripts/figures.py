"""Rebuild the anonymous figure coordinates from the two T2 submissions."""
from pathlib import Path
import json
import sys
import h5py
import numpy as np

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / "Submission/T2/embryo"
files = (source / "Submission1/T2_embryo_E7.75.h5ad",
         source / "Submission2/T2_embryo_E7.75_shape_v2.h5ad")
with h5py.File(files[0], "r") as a, h5py.File(files[1], "r") as b:
    for field in ("obs/_index", "var/_index", "X"):
        assert np.array_equal(a[field][:], b[field][:]), field
    assert a["X"].shape == (2000, 497)
    clouds = [f["obsm/spatial_3D"][:].astype(float) for f in (a, b)]

delta = np.linalg.norm(clouds[1] - clouds[0], axis=1)
highlight = set(np.argsort(delta)[-100:])
center = clouds[0].mean(axis=0)
_, _, axes = np.linalg.svd(clouds[0] - center, full_matrices=False)
points = [(x - center) @ axes.T for x in clouds]
# Coordinates only, in a shared basis. Keep row order for paired comparisons.
data = dict(first=points[0].round(2).tolist(), final=points[1].round(2).tolist(),
            moved=sorted(map(int, highlight)))
(root / "img/cloud-data.js").write_text("window.embryoPoints=" + json.dumps(data, separators=(",", ":")) + ";")

svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 458">',
       '<title>Two E7.75 predictions in the same principal-axis frame</title>']
for coords, title, offset in zip(points, ("First submission", "Final submission"), (0, 506)):
    svg += [f'<g transform="translate({offset},0)">',
            '<rect width="494" height="458" rx="10" fill="#102e40"/>',
            f'<text x="20" y="32" fill="#fff" font-family="sans-serif" font-size="21">{title}</text>',
            '<path d="M247 46v380M18 227h458" stroke="#355260" stroke-width="1"/>']
    for i in sorted(range(len(coords)), key=highlight.__contains__):
        x, y, _ = coords[i]
        col, r = ("#ffae66", 2.8) if i in highlight else ("#72d7cd", 1.65)
        svg.append(f'<circle cx="{247+x*.56:.2f}" cy="{227-y*.56:.2f}" r="{r}" fill="{col}" opacity=".88"/>')
    svg += ['<path d="M20 434h56" stroke="white" stroke-width="3"/>',
            '<text x="85" y="440" font-size="16" font-family="sans-serif" fill="white">100</text></g>']
svg.append('</svg>')
(root / "img/submissions.svg").write_text("\n".join(svg))
print("Median and 95th percentile of displacement", np.percentile(delta, [50, 95]))
print("Projected bounds", [(p.min(0), p.max(0)) for p in points])
