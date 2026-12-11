# Samra Azizli — Site 1101 Portfolio

A simple, responsive portfolio built with plain HTML, CSS, and JavaScript. No frameworks, build tools, or dependencies are required.
**Live site:** https://thana-hub.github.io/


## Pages

- `index.html` — Home page and introduction
- `about.html` — Background, learning notes, and a small interactive activity
- `projects.html` — Hardware, Hour of Code / AI, and robotics projects

## Project structure

```text
site-1101-portfolio/
├── index.html
├── about.html
├── projects.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── profile.jpg
│       ├── project1.jpg
│       ├── project2.jpg
│       └── project3.jpg
└── README.md
```

## Run locally

Open `index.html` in a browser. For local preview, you can also start a basic server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. The GitHub repository link in the page navigation and footer is `https://github.com/Thana-hub/Thana-hub.github.io`.
2. Keep the image filenames shown above unless you also update their paths in the HTML.
3. The three project video links in `projects.html` are already set to the supplied YouTube URLs.

The GitHub Pages default home page is `index.html`. Publish the repository using GitHub Pages from its root (or the root of your chosen publishing branch).

## Accessibility and responsive layout

The site includes semantic page landmarks, keyboard-visible focus styles, a skip link, descriptive image text, a mobile navigation toggle, and reduced-motion support. Layouts adapt for smaller screens.
