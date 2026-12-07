# TinkRex 8051

A static copy of the TinkRex Google Site: https://sites.google.com/tukwila.wednet.edu/tinkrex/

Plain HTML and one stylesheet. No build step, no JavaScript.

| Page | File |
| --- | --- |
| Home | index.html |
| Join the team! | join-the-team.html |
| Events | events.html |
| Robots | robots.html |
| Mascots | mascots.html |
| Sponsors | sponsors.html |
| More info on subteams | more-info-on-subteams.html |

## The cover photo

`assets/img/hero-photo.svg` is the placeholder standing in for the team photo. Drop the real photo into `assets/img/` and change the two `url(../img/hero-photo.svg)` values in `assets/css/styles.css` (the `.hero` and `.page-hero` rules).

## Editing

- All text is written directly in the HTML: find the words and change them.
- To add a newsletter, copy one `<li>` in `index.html` and change the date and link.
- The colours are the tokens at the top of `styles.css`: `--bar` is the black bar, `--link` is link blue.
- Every page repeats the same top bar and footer, so change those in all seven files.

## Publishing

GitHub Pages serves `main` from the repository root, so a saved change appears after the next build (usually a minute or two).
