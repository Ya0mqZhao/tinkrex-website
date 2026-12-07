# TinkRex 8051 — team website

A static site for **TinkRex**, FIRST® Robotics Competition Team 8051 at Foster Senior High School in Tukwila, Washington. It is a rebuild of the team's Google Sites page as plain HTML, CSS and JavaScript.

**Live site:** https://ya0mqzhao.github.io/tinkrex-website/

No build step, no framework, no database, no dependencies to install. Open `index.html` in a browser and it runs.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page structure. Section headings and permanent copy live here. |
| `assets/js/content.js` | **Everything you edit day to day** — newsletters, achievements, stats, socials, donate link, email. |
| `assets/js/main.js` | Builds the lists from `content.js`. You normally never touch this. |
| `assets/css/styles.css` | Colours, fonts and spacing. Design tokens are at the top in `:root`. |
| `favicon.svg` | The 8051 tab icon. |

## Add a newsletter

Open `assets/js/content.js`, find `newsletters: [`, and add a line at the **top** (newest first):

```js
{ date: '05/20/26', title: 'Team newsletter', url: 'https://docs.google.com/document/d/DOC_ID/edit' },
```

- `date` is whatever you want on the card, e.g. `'05/20/26'`.
- `title` is the small uppercase label under the date.
- `url` is the Google Doc link: open the doc, click Share, copy the link.
- Keep the comma at the end of the line.

Delete a line to remove that newsletter.

## Add an achievement

Same file, under `achievements: [`. Newest first:

```js
{
  year: '2027',
  title: 'Won the PNW District event',
  detail: 'One or two sentences about what happened.'
},
```

`detail` is optional — leave it out for just a heading.

## Add or change a social link

Under `socials: [`:

```js
{ name: 'YouTube', handle: '@tinkrex8051', url: 'https://youtube.com/@tinkrex8051', icon: 'link' },
```

Available `icon` values: `instagram`, `tiktok`, `trophy`, `mail`, `link`. Use `link` for anything else.

## Change the donate link or email

Under `links: {`:

```js
links: {
  donate: 'https://secure.givelively.org/donate/washington-first-robotics/tink-rex',
  donateLabel: 'Donate to TinkRex',
  email: 'tinkrex8051@gmail.com'
}
```

## Change the wording

- Hero headline, tagline and buttons: `hero` in `content.js`.
- The three purpose cards: `purpose` in `content.js` (one string per card, add a fourth string for a fourth card).
- The goal paragraph: `goal` in `content.js`.
- Section titles like “Updates from the shop”: directly in `index.html`.

## Change the colours

At the top of `assets/css/styles.css`:

```css
:root {
  --bg: #070b12;        /* page background */
  --accent: #41a7ff;    /* links, highlights */
  --flame: #ff6b3d;     /* the #1 panel */
  --text: #e9eff9;
  --muted: #98aac5;
}
```

Change a value, refresh, done.

## Publishing changes

1. Edit the file on GitHub (pencil icon) or locally.
2. Commit to `main`.
3. GitHub Pages rebuilds in about a minute. Refresh the live site.

## Hosting (GitHub Pages)

Pages is already configured for this repository: **Settings → Pages → Source: Deploy from a branch, `main`, `/ (root)**.

Repo: https://github.com/Ya0mqzhao/tinkrex-website

## Add a whole new section

Copy an existing `<section class='section' id='...'>` block in `index.html`, give it a new `id`, and add a matching `<a href='#your-id'>` link in the header nav and footer nav. Reuse the existing classes (`section`, `section-head`, `wrap`, `grid` helpers) so it matches the rest.

## Running it locally

Just double-click `index.html`. If you want a local server instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Notes

- The site loads two Google Fonts (Space Grotesk and Inter). Remove those `<link>` tags in `index.html` if you want zero external requests; the CSS falls back to system fonts.
- Content comes from the original Google Sites page. Newsletter dates and links are exactly as published there.
