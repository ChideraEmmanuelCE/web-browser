# Jeffrey Browser

A lightweight, responsive browser-style start page built with plain HTML, CSS, and JavaScript.

## Run locally

No build tools, package manager, API key, or paid service is required.

1. Clone the repository.
2. Open `index.html` in a modern browser.

## Current features

- Responsive dark/light interface.
- Search field with suggestions that appear only after the user starts typing.
- Google web search for search queries.
- Direct navigation for website addresses.
- Quick-access links.
- Bookmarks and recent searches stored in the browser's local storage.

## Important scope note

This is a browser-style web application and start page, not a standalone browser engine. Searches and website visits open in a separate browser tab. A website cannot become a full Chromium/Firefox replacement using only front-end HTML, CSS, and JavaScript; that would require a desktop/mobile application shell and browser engine integration.

## Collaboration

- Keep changes focused and use descriptive commit messages.
- Create feature branches for larger changes and open pull requests for review.
- Avoid committing API keys, passwords, or other secrets.
- Test the page at both mobile and desktop widths before merging.

## Project structure

```
.
├── index.html
└── README.md
```


## Browser workspace updates

The app now includes a multi-tab workspace, address/navigation controls, local tab restoration, and a dedicated search-destination screen. Search destinations link to live results from Google Web, Images, News, YouTube, Maps, Bing, and DuckDuckGo.

**Limitations:** this remains a browser-style web app. Browser security restrictions prevent a normal website from embedding many third-party sites, controlling their internal navigation, or acting as a full browser engine. Some destinations therefore open in a separate tab. Tabs and bookmarks are saved locally in the browser profile.
