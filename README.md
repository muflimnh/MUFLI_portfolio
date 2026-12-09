# Mufli — Personal Portfolio

A responsive, monochrome one-page portfolio for Mubaris Mufli Muhammath. It uses plain HTML, CSS and JavaScript, with no build step or package dependencies. Featured work includes CineVault, ColomboHomesLK and InView.

## Preview locally

From this folder, run the npm development script and open `http://localhost:4174`:

```sh
npm run dev
```

The site is plain HTML, CSS and JavaScript, so this starts a static file server without installing dependencies. You can also run `npm start`. Stop the server with `Ctrl+C`.

## Personalize before publishing

- **Portrait:** `assets/profile-photo.svg` is abstract placeholder artwork, not a likeness. Replace it with a real portrait when one is available and update the `src` in `index.html`.
- **Contact details:** The current email, LinkedIn, GitHub and location values are in `script.js` under `portfolioDetails.contact`.
- **Project links:** Public project links are in `index.html`.
- **Project stacks:** Each project card shows its confirmed technology stack with local monochrome logos. InView’s stack details were not available in the project information, so the card says so instead of guessing.
- **Project preview:** `assets/cinevault-preview.svg` is an illustrated grayscale interface preview, not a screenshot. CineVault’s live demo and repository buttons point to verified project links.
- **Copy:** Review the project descriptions and personal details before publishing, and keep experience, qualifications and skill claims accurate.

No unsupported credentials, dates, outcomes or skill levels have been added.

## Files

- `index.html` — page content, projects and section structure
- `styles.css` — responsive grayscale design, layout and motion
- `script.js` — mobile navigation, contact links and accessible section reveals
- `assets/profile-photo.svg` — replaceable abstract profile placeholder
- `assets/cinevault-preview.svg` — illustrated CineVault interface preview
- `assets/tech-icons.svg` — local monochrome technology logo sprite
- `assets/favicon.svg` — M. site icon
- `ANTIGRAVITY_HANDOFF.md` — project guidance for a future coding session
