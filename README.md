# TinkRex 8051 — team website

A straight copy of the TinkRex 8051 Google Site:
<https://sites.google.com/tukwila.wednet.edu/tinkrex/>

Every line of text, the headings, the newsletter links, the donate link, the
social links and the email are pasted into `index.html` exactly as they appear on
the Google page, in the same order. Nothing is rewritten or added.

**Live site:** <https://ya0mqzhao.github.io/tinkrex-website/>

## Editing

Everything is in `index.html`, top to bottom, as plain HTML — no build step, no
JavaScript, no dependencies. Open the file in any editor and change the text in
place.

**Add a newsletter** — copy one line in the newsletters list and change the date
and the Google Doc link:

```html
<li><a href="https://docs.google.com/document/d/PASTE_ID/edit">05/20/26</a></li>
```

**Change any text** — edit the paragraph between its `<p>` and `</p>` tags.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: text, headings and links |
| `assets/css/styles.css` | Colours and type (tokens at the top) |
| `favicon.svg` | Browser tab icon |

## Publishing

Commit to `main` and GitHub Pages rebuilds the live site in about a minute:

- Repo: <https://github.com/Ya0mqzhao/tinkrex-website>
- Pages: branch `main`, folder `/`

## Note on photos

The original Google Site's images could not be exported, so this page is
text-only.
