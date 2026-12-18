# Hero art: file names are a contract

The hero code positions every layer in a fixed 765 x 546 "design space" and
does NOT depend on a texture's pixel size. To sharpen the page, overwrite a
file here with a higher-resolution version of the artwork. Scene geometry
uses design units; source pixel dimensions only provide image aspect ratios.

| File                | Now (px)   | Shown at (design units) | Notes |
|---------------------|------------|-------------------------|-------|
| bg.jpg              | 1530x1092  | 765 x 546 (+ mirrored sides) | WebP/AVIF ok, WITHOUT cats/label baked in |
| door.jpg            | 500x810    | 250 x 405               |       |
| cat.png             | 211x306    | 66.2 x 96, four instances | Each has a countdown tablet |
| lantern.png         | 528x768    | 123.75 x 180, two instances | String at 29.2% from left; right is mirrored |
| title.png           | 1405x96    | ~450 x 31               | fine as is (or SVG) |

The countdown plates cover the tablets on the individual cat artwork.
