# Animated Search Bar Input

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-search-bar-input/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 10.53-second screen recording titled **Animated Search Bar Input — Using HTML CSS**.

## What the video shows

The recording displays a dark charcoal demo canvas with a centered search icon. Clicking the icon expands a compact dark input field. The cursor appears, and the demonstrator types `coding.stella`, selects the text, then returns to the collapsed search icon.

The code panels visible in the video show CSS variables for dark mode (`--bg`, `--fg`, `--input`, `--primary`), a centered body layout, a form with `max-width: 17em`, and a `showCaret` keyframe. The source panel is small, so this project reconstructs the visible interaction and style rather than claiming to be the creator's verbatim source.

## Features

- Search icon centered on the page when collapsed.
- Smooth animated expansion to a 17em input.
- Animated icon tint and caret.
- Type, select, clear and submit search text.
- Escape closes the search.
- Click outside closes an empty search.
- Responsive sizing and reduced-motion support.
- No dependencies or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Files

```text
animated-search-bar-input/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Integration

Replace the demo `submitSearch()` function in `script.js` with your API or site-search handler to connect it to real search results.
