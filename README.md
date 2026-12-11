# ABES Events - College Event Portal
A responsive college festival website built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no backend.

## Features
Countdown timer, event cards with category filter, registration form (validation + localStorage), date-wise schedule, gallery with lightbox, announcements, contact form, mobile menu.
**Note:** this is a frontend demo. Registrations stay in your browser's localStorage; the contact form sends nothing.

## Structure
index.html, events.html, schedule.html, gallery.html, contact.html, css/style.css, js/script.js, images/

## Customising
Edit the `events` and `announcements` arrays at the top of `js/script.js`. To use real photos, add files to `images/` and swap the gallery placeholders for `<img>` tags.

## Run locally (VS Code Live Server)
1. Open the folder in VS Code. 2. Install the "Live Server" extension. 3. Right-click `index.html` > Open with Live Server.

## Upload to GitHub
```
git init
git add .
git commit -m "College event portal"
git branch -M main
git remote add origin https://github.com/<username>/college-event-portal.git
git push -u origin main
```
Create the empty repository on github.com first.

## Deploy
**GitHub Pages:** repo > Settings > Pages > Source: Deploy from a branch > main / root > Save. The site appears at `https://<username>.github.io/college-event-portal/`.
**Netlify:** app.netlify.com > Add new site > Import from GitHub (or drag the folder into Netlify Drop). No build command needed.
