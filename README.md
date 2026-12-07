# Mufli — Personal Portfolio

A responsive, monochrome one-page portfolio for Mubaris Mufli Muhammath. It currently features ColomboHomesLK and the multilingual inbox concept. It uses plain HTML, CSS and JavaScript, so there is no build step or dependency install.

## Preview locally

From this folder, start any static file server and open the address it prints. For example:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Personalize before publishing

- **Portrait:** Replace `assets/profile-photo.svg` with your own image, then update the image `src` in `index.html` to match its filename. The current artwork is an abstract placeholder, not a likeness.
- **Contact and project links:** Fill in the empty values near the top of `script.js` under `portfolioDetails`.
- **Location:** Add the location in that same `contact` object when you want it shown.
- **Copy:** Review the project descriptions and update them to match the final versions you want to present.

The contact and project links currently use details supplied by Mufli. Update them in `script.js` if any of them change. No unsupported credentials, dates, outcomes, or skill levels have been added.

## Files

- `index.html` — page content and section structure
- `styles.css` — responsive monochrome design and motion
- `script.js` — menu, project card interactions, and editable links
- `assets/profile-photo.svg` — replaceable abstract profile placeholder
- `assets/favicon.svg` — M. site icon
- `ANTIGRAVITY_HANDOFF.md` — steps and a ready prompt for continuing in Antigravity, Codex, or another coding agent
