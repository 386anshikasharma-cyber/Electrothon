# Hero art assets

Hero layers use a 1920 x 1080 design space, with one design unit per source pixel in `bg.jpg`.

| File | Source size | Design size | Notes |
|---|---:|---:|---|
| bg.jpg | 1920 x 1080 | 1920 x 1080, repeated across a 5W plane | Background contains no cats or text |
| door.jpg | 572 x 926 | 625.5 x 908 per leaf | Horizontally cropped to preserve its aspect ratio |
| cat.png | 133 x 197 | 133.7 x 198, four instances | Countdown digits overlay the gold tablet |
| lantern.png | 177 x 382 | 177 x 382, two instances | String pin at image horizontal centre; right is mirrored |
| devfolio-d.png | 199 x 223 | 1.25em height in Devfolio CTA | White Devfolio "D" icon on transparent background |
| spec-logo.png | 662 x 373 | 197u width (60u, 38u) on desktop | White SPEC NITH logo on transparent background |

The title is rendered as live text. Orewa and Kogama are loaded from `public/fonts/`.
