# Hero art: file names are a contract

The hero code positions every layer in a fixed 765 x 546 "design space" and
does NOT depend on a texture's pixel size. To sharpen the page, overwrite a
file here with a higher-resolution version of the SAME artwork and the SAME
file name (same aspect ratio). No code change needed.

| File                | Now (px)   | Shown at (design units) | Recommended (px) |
|---------------------|------------|-------------------------|------------------|
| bg.jpg              | 1530x1092  | 765 x 546 (+mirrored sides) | 3060x2184 (min 2295x1638), WebP/AVIF ok, WITHOUT cats/label baked in |
| door.jpg            | 500x810    | 250 x 405               | 1000x1620        |
| cats.png            | 268x96     | 268 x 96                | 1072x384         |
| lantern-left.png    | 87x195     | 87 x 195                | 348x780          |
| lantern-right.png   | 87x195     | 87 x 195                | 348x780          |
| title.png           | 1405x96    | ~450 x 31               | fine as is (or SVG) |

Note: the current bg.jpg is a flattened composite: the cats and the
"registrations open in:" pill are baked in, and the cats/countdown overlays
cover them. A clean plate (no cats, no label) removes any ghosting risk.

Quick stopgap if no originals exist: upscale with Upscayl (Real-ESRGAN),
export at the sizes above, keep the same names.
