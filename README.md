# TinkRex 8051 — team website

A recreation of the TinkRex 8051 Google Site:
<https://sites.google.com/tukwila.wednet.edu/tinkrex/>

It follows the original's design — dark navy header with the page menu, a
dusk-photo hero with the big **TinkRex** wordmark, white content sections and a
dark footer with Support Us / Our Socials / Email — and keeps the original
wording, in the original order.

**Live site:** <https://ya0mqzhao.github.io/tinkrex-website/>

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home — Purpose, Our Goal, Achievements, Newsletters |
| `join-the-team.html` | Join the team! |
| `events.html` | Events — upcoming and past competitions |
| `robots.html` | Robots — Lillian (2023) and Timmy (2022) |
| `mascots.html` | Mascots — Tink |
| `sponsors.html` | Sponsors — tiers and current sponsors |
| `more-info-on-subteams.html` | More info on subteams |

`assets/css/styles.css` holds the colours, type and layout for every page;
`favicon.svg` is the tab icon.

## Editing

Plain HTML, no build step and no JavaScript. Open a page and change the text in
place. The header and footer blocks are the same on every page — when you change
a nav link or a social link, change it in each page.

**Add a newsletter** — copy one line in the newsletter list on `index.html`:

```html
<li><a href="https://docs.google.com/document/d/PASTE_ID/edit">05/20/26</a></li>
```

**Change the colours** — the tokens at the top of `assets/css/styles.css`:
`--navy` header/footer, `--accent` purple highlights and the Donate button,
`--link` link blue, `--max` content width.

## Publishing

Commit to `main` and GitHub Pages rebuilds the live site in about a minute:

- Repo: <https://github.com/Ya0mqzhao/tinkrex-website>
- Pages: branch `main`, folder `/`

## Note on photos

The original Google Site's team photo and other images could not be exported, so
the hero uses a dusk-sky gradient in the same colours instead. Drop a photo in
and point `.hero` at it to restore the real image.
