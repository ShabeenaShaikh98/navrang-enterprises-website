# Navrang Enterprises Website

A responsive multi-page website for Navrang Enterprises, showcasing its solar power, telecom, IT infrastructure, electrical, and integrated service offerings.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Poppins) and AOS animations loaded from CDNs

## Run locally

No build step or package installation is required.

1. Open `index.html` directly in a browser, or
2. Serve the project directory with any static web server, then visit the displayed local URL.

For example, with VS Code, use the **Live Server** extension and open `index.html`.

## Project structure

```
.
|-- index.html       # Home page
|-- about.html       # About page
|-- services.html    # Services page
|-- projects.html    # Projects page
|-- gallary.html     # Gallery page
|-- contact.html     # Contact page
|-- css/
|   `-- style.css    # Shared site styling
|-- js/
|   `-- script.js   # Navigation, hero slider, and UI interactions
`-- img/             # Website images and visual assets
```

## Notes

- Several images and fonts are loaded from external URLs, so an internet connection is needed for those assets.
- Keep relative paths intact when deploying so pages can find the shared CSS, JavaScript, and image folders.

