# TinkRex 8051 — team website

A recreation of the TinkRex 8051 Google Site
(<https://sites.google.com/tukwila.wednet.edu/tinkrex/>) as a plain static
site. The wording, section order and links match the original page:

1. `Foster Senior High School's TinkRex` / **FIRST® Robotics Team 8051**
2. PURPOSE — three paragraphs
3. OUR GOAL
4. ACHIEVEMENTS
5. Newsletters below! — five dated Google Doc links
6. Support Us: — Donate
7. Our Socials: — Instagram, Tik Tok, Blue Alliance, Email

No build step and no dependencies: open `index.html` in a browser, or serve the
folder with `python3 -m http.server 8000`.

**Live site:** <https://ya0mqzhao.github.io/tinkrex-website/>

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure and the section headings |
| `assets/js/content.js` | **All text and links — the file you edit** |
| `assets/js/main.js` | Fills the page from `content.js` (no need to touch) |
| `assets/css/styles.css` | Colours, type and spacing (tokens at the top) |
| `favicon.svg` | Browser tab icon |

## Editing

Everything visitors read lives in `assets/js/content.js`.

**Add a newsletter** — copy one line and change the date and URL:

```js
newsletters: [
  { date: "05/20/26", url: "https://docs.google.com/document/d/PASTE_ID/edit" },
  { date: "04/29/26", url: "https://docs.google.com/document/d/1ACqhl3V..." },
  ...
]
```

**Add an achievement** — add a string:

```js
achievements: [
  "Finally made it to the PNW District Championship in 2026 !",
  "Won the 2026 district event"
]
```

**Change a paragraph** — edit the strings under `purpose` (one string per
paragraph) or `goal` (one string).

**Change a link** — `support.donateUrl` for the donate button,
`socials.items` for Instagram / TikTok / Blue Alliance, `email.address` for the
contact address. Social entries look like
`{ label: "Instagram", url: "https://www.instagram.com/tinkrex/" }` and the URL is
shown as the link text.

## Publishing

Commit to `main` and GitHub Pages rebuilds the live site in about a minute:

- Repo: <https://github.com/Ya0mqzhao/tinkrex-website>
- Pages: branch `main`, folder `/`

## Style tokens

`assets/css/styles.css` starts with the palette (`--text`, `--muted`, `--line`,
`--link`) and the content width (`--max`). Change one value there to restyle the
whole page.

## Note on photos

The original Google Site's images could not be exported, so this page is
text-only. Text and links are kept verbatim.
