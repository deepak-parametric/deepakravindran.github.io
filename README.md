# Deepak Ravindran — Engineering Portfolio

A responsive, static personal engineering portfolio built with HTML, CSS, JavaScript and Three.js.

## Run locally
1. Extract the ZIP.
2. Open the folder in Visual Studio Code.
3. Install the VS Code extension **Live Server** (or use any local static web server).
4. Right-click `index.html` → **Open with Live Server**. The site opens in Chrome.
5. Internet is required for Google Fonts and the Three.js CDN script. The portfolio text, extracted images and PDFs are local.

You can also open `index.html` directly in Chrome; a local server is recommended for consistent browser behaviour.

## Edit the website
- `index.html` — all portfolio content, project text, education, experience and publication details.
- `styles.css` — colours, typography, layout, responsive breakpoints and effects.
- `script.js` — Three.js hero scene, navigation, reveal effects, project expanders and image lightbox.
- `assets/projects/` — original raster images extracted from the supplied portfolio PDF.
- `assets/Deepak-Ravindran-Resume.pdf` — resume download target.
- `assets/Deepak-Ravindran-Portfolio.pdf` — source portfolio PDF.

The LinkedIn button currently points to the profile URL embedded in the supplied resume: https://www.linkedin.com/in/deepakmit

## Publish with Netlify
1. Create/sign in to a Netlify account.
2. Choose **Add new site → Deploy manually**.
3. Drag the extracted `deepak_engineering_portfolio` folder (or its contents) into the deploy area.
4. Netlify will publish the static site and provide a temporary `*.netlify.app` address.

## Connect deepakravindran.com
1. In Netlify, open the site → **Domain management → Add a domain**.
2. Enter `deepakravindran.com` and add `www.deepakravindran.com` as an alias if desired.
3. Follow the DNS records Netlify displays at your domain registrar. Commonly, the apex domain uses Netlify's recommended A/ALIAS records and `www` uses a CNAME to your Netlify site hostname; use the exact values Netlify provides.
4. Set the primary domain and wait for DNS propagation. Enable Netlify HTTPS once DNS is verified.

## Notes
- The hero 3D object is procedurally generated from Three.js geometry; it is a decorative aerospace-inspired visual, not a claimed project CAD model.
- No project imagery has been invented. The project images included here are extracted from pages 4–6 of the supplied portfolio PDF. Projects without images in the PDF are presented as text-led cards.
- The portfolio PDF itself contains four research publications and nine project entries; all are represented on the site.
