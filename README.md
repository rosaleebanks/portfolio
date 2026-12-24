# Rosalee Banks: academic website

[![Home page of Rosalee Banks's website](images/site-preview.jpg)](https://rosaleebanks.github.io/portfolio/)

**[Visit the live site](https://rosaleebanks.github.io/portfolio/)**

I'm a PhD student in Criminal Justice at Temple University. This is the home for my research, teaching, service, and creative work.

[Research and Publications](https://rosaleebanks.github.io/portfolio/research.html) · [Teaching](https://rosaleebanks.github.io/portfolio/teaching.html) · [Service](https://rosaleebanks.github.io/portfolio/service.html) · [Guest Lecture](https://rosaleebanks.github.io/portfolio/guest-lectures.html) · [Content](https://rosaleebanks.github.io/portfolio/content.html) · [CV](https://rosaleebanks.github.io/portfolio/cv.html)

---

This is a plain HTML website. GitHub Pages publishes it automatically every time a change is saved to the `main` branch. Changes usually show up on the live site within one or two minutes.

## How to update the site

You can do everything below in your web browser on GitHub. Open a file, click the pencil icon (Edit), make your change, then click **Commit changes**.

### Add a publication, talk, news item, media mention, or course

Edit **`data.js`**. It holds every list on the site. Each item looks like this:

```js
{
  authors: "Banks, R., & Gravel, J.",
  year: "2027",
  title: "Your article title",
  venue: "*Journal Name*, 12(3), 45-67.",
  link: "https://doi.org/..."
},
```

1. Find the right list (`news`, `publications`, `talks`, `media`, `courses`, or `taCourses`).
2. Copy an existing item, from `{` to `},`.
3. Paste it at the top of that list and change the words.
4. Keep the quotation marks and the comma after each `}`.
5. Put `*asterisks*` around words you want in italics.
6. Leave `link: ""` empty if there is no web address yet.

### Add a news card to the Home page carousel

In `data.js`, copy a card in the `news` list and paste it at the top:

```js
{
  when: "March 2027",
  title: "Presented at ACJS",
  image: "images/news/acjs.jpg",
  alt: "Rosalee presenting at ACJS",
  link: "https://example.com/article"
},
```

Upload the picture to `images/news` first. For `link`, use a full web address for an outside article, or a page name like `award-taylor.html` for a page on your site. To make a new page about something, copy `award-taylor.html`, rename it, and change the words.

### Update your CV

Save your CV as a PDF named **`Banks_CV.pdf`**. In the `files` folder on GitHub, click **Add file**, then **Upload files**, and upload it. It replaces the old one. Then change the "Last updated" date in `cv.html`.

### Change text on a page

Each page has its own file: `index.html` (Home), `research.html` (Research and Publications), `teaching.html`, `service.html`, and `cv.html`. Find the sentence you want to change and edit it. Text sits between tags like `<p>` and `</p>`. Change the words, and leave the tags alone.

### Change the secret game room

The pop-up behind "avid gamer" on the Home sticky note is near the bottom of `index.html`, under "Secret game room". Change the words there. The look of each game title is in `css/gaming.css`. A direct link to the full page version is `index.html#gaming`.

### Change the secret ceramics pop-up

The pop-up behind "ceramics" on the Home sticky note is in `index.html`, under "Secret art board". Change the words there. A direct link to the full page version is `index.html#ceramics`.

The art projects are the `art` list in `data.js`. Each one is a polaroid on the board and has its own page, made for you by `art.html`. To add a project, upload its photos to `images/ceramics`, copy a whole project from `{` to `},` in the list, and change the `id`, words, and photo names.

### Add a research project

In `research.html`, copy one whole `<div class="card">` ... `</div>` block, paste it where you want it, and change the label, title, and description.

### Change your photo

Upload a new square photo to the `images` folder named `rosalee.jpg`.

### Change contact details or the menu

Open `js/site.js`. Contact links are in `CONTACT` near the top, and the menu is the `PAGES` list. The footer address is a few lines lower.

### Change colors

Open `css/style.css`. The colors are listed at the top. For example, `--accent` is the purple used for links and highlights. After changing colors, change the `?v=` number after `css/style.css` at the top of each page so browsers load the new colors.

## If something breaks

A missing quote or comma in `data.js` can make lists disappear. Open the repo's **Commits** history, click the last change, and compare it with the one before. You can always restore an earlier version from there.

## Files

| File or folder | What it is |
| --- | --- |
| `data.js` | Your update file: news, publications, talks, media, courses |
| `*.html` | One file per page |
| `css/style.css` | Colors, fonts, and layout |
| `js/site.js` | Builds the menu, footer, and lists (rarely needs edits) |
| `images/` | Photos |
| `files/Banks_CV.pdf` | Your CV |
