# FilippoWeb

Personal website of Filippo Sacchiero: AI projects, experience and contact.

**Live:** https://filippo1sacchiero.github.io/FilippoWeb/

## What's on the site
- **Projects:** a selection of AI agents, computer-vision demos and interactive web projects. Most of them run directly in the browser.
- **Experience & education:** Business Intelligence and Project Management at Mercedes-Benz AG; master's degree at Hochschule Pforzheim; bachelor's degree at the University of Ferrara.
- **About & contact**

The site is available in **English, Italian and German**. The language follows the browser and can be switched in the top right corner; the choice is remembered.

## How it's built
One static page, no build step and no dependencies:

| File | Content |
|---|---|
| `index.html` | Page, styles and script (translations included) |
| `mypic.jpg` | Profile photo |

Light and dark mode follow the system setting. Fonts: Fraunces and Inter (Google Fonts).

## Run it locally
Open `index.html` in a browser.

## Publish changes
Commit and push to `main`: GitHub Pages republishes the site in about a minute.

## Edit the texts
English texts are in the HTML; Italian and German are in the `T` object in the script at the bottom of `index.html`. Every translated element has a `data-i18n` key that matches an entry there.
