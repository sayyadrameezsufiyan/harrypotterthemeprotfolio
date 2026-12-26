# Sufi — A Wizarding Portfolio

A cinematic, responsive developer portfolio inspired by a magical academy, showcasing Sayyad Rameez Sufiyan's cybersecurity, software development, IoT projects and educational journey.

**Live demo:** [sufiportfolio.vercel.app](https://sufiportfolio.vercel.app/)

![Invitation chapter](docs/screenshots/01-invitation.jpg)

## Features

- Ten themed chapters, from a parchment invitation and castle entrance to a final chapter.
- Interactive skill cards, project dialogs, and a journey timeline.
- Animated wand effects, atmospheric visual transitions and accessible chapter navigation.
- A local, rule-based portfolio guide answering résumé-related questions; no external AI API key is needed.
- Responsive navigation and contact links.
- Next.js App Router wrapper around the original vanilla HTML, CSS and JavaScript application.

## Screenshots

| Skills | Projects |
| --- | --- |
| ![Interactive skills chapter](docs/screenshots/02-skills.jpg) | ![Project gallery](docs/screenshots/03-projects.jpg) |

![Final chapter](docs/screenshots/04-final-chapter.jpg)

## Technology

Next.js 16, React 19, TypeScript, HTML5, CSS3, vanilla JavaScript, Tailwind CSS 4, pnpm and Vercel Analytics.

## Run locally

The original static portfolio can run without a Node.js build:

```bash
cd public
python -m http.server 8080
```

Visit http://localhost:8080/portfolio.html.

For the original Next.js wrapper, use Node.js compatible with Next.js 16 and the pnpm version declared in `package.json`:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Visit http://localhost:3000. A production build uses `pnpm build` and `pnpm start`.

## Project structure

```text
harrypotterthemeprotfolio/
├── app/                     # Next.js entry point and layout
├── components/ui/           # UI components
├── lib/                     # Utilities
├── public/
│   ├── assets/              # Original wizarding scene artwork
│   ├── portfolio.html       # Portfolio entry document
│   ├── *.css                # Theme and responsive styles
│   └── *.js                 # Chapter navigation and interactions
├── docs/
│   ├── screenshots/         # Live portfolio previews
│   └── source-manifest.json
├── package.json
├── pnpm-lock.yaml
├── README.md
└── LICENSE
```

- `app/` – Next.js App Router entry point and global styles.
- `public/portfolio.html` – the interactive portfolio document.
- `public/*.js` – navigation, wand effects, invitation, themed rooms and résumé-based data.
- `public/*.css` – visual styling.
- `public/assets/` – original scene artwork.
- `components/`, `lib/` – original reusable UI component and utilities.
- `docs/screenshots/` – screenshots of selected live portfolio chapters that do not display personal contact or detailed résumé data.
- `docs/source-manifest.json` – SHA-1 verification of original Vercel source files.

## Public source and privacy

This repository preserves the original application structure, interactions, and artwork from the Vercel deployment. The mobile number is removed. Personal contact/profile links, precise location, detailed education records, grades, and employment dates have been replaced with editable or general-purpose content in `public/resume.js` and `public/rooms.js`. This keeps the portfolio reusable while protecting the owner's personal details. The original deployment itself was not changed.

The 40 original source and public asset files were recovered and verified before the privacy edits. See `docs/source-manifest.json` for original and published hashes. JavaScript syntax and local asset references were checked; a full Next.js production build has not been run.

## License

The original software code is available under the MIT License. See `LICENSE`. Third-party artwork, trademarks, résumé data, contact details, and content remain subject to their respective rights; the software license does not grant rights to such material.

## Attribution

This is an unofficial wizard-themed personal portfolio. It is not affiliated with or endorsed by the Harry Potter franchise or its rights holders. Any third-party marks and artwork retain their respective ownership; permission for original code does not grant rights to third-party assets.

Customize the general résumé, optional public contact email, and project links in `public/resume.js`, and customize timeline milestones in `public/rooms.js`.
