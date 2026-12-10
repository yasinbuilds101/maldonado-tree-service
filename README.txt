MALDONADO TREE SERVICE — WEBSITE
================================

A complete, static, ready-to-deploy website. No build step, no database,
no server code required.

FILES
-----
index.html        the whole site (one page, anchor navigation)
styles.css        all styling (design tokens at the top)
script.js         small enhancements (entrances, hero shutter, drag row)
                  the site is fully readable without it
assets/
  logo.png                  the original company logo (untouched)
  favicon.png               browser tab icon (from the logo)
  apple-touch-icon.png      iOS home-screen icon (from the logo)
  og.jpg                    social sharing image (a real crew photo)
  img/                      optimized photos from the company's own library
  fonts/                    self-hosted Big Shoulders + Public Sans (OFL)

DEPLOY
------
cPanel / any shared host:
  1. Extract this ZIP.
  2. Upload the CONTENTS (index.html, styles.css, script.js, assets/) into
     public_html (or a subfolder such as public_html/newsite).
  3. Point the domain at the folder. Done.

GitHub Pages:
  1. Create a repository, push these files to the branch your Pages
     environment serves. No configuration needed.

Netlify / Cloudflare Pages:
  1. Drag the extracted folder into the dashboard, or connect the repo.
     Build command: none. Publish directory: / (root).

NOTES
-----
- Fonts are self-hosted and licensed under the SIL Open Font License 1.1
  (see assets/fonts/OFL-*.txt). They load offline and on any host.
- The estimate buttons open the visitor's email app with the service
  pre-filled (omar@maldonadotreeservice.com). To receive form submissions
  in a dashboard instead, connect Netlify Forms or a cPanel form script
  to the contact section.
- Photos are the company's own, re-optimized for the web (~1.7 MB total).
- To change the phone number or address, edit index.html (contact rows,
  header, footer, and the JSON-LD block).
