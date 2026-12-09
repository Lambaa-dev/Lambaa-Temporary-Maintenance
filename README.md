# Lambaa — Temporary Maintenance Website
# موقع لمبة المؤقت أثناء صيانة التطبيق

Static, temporary public website for **lambaa.sa** while the Lambaa app is under maintenance.

This repository is intentionally separate from **Lambaa-Platform**. It contains no backend, accounts, database, API credentials, analytics, or email subscription forms.

## Contents
- WebSec Bootcamp registration and information.
- Lambaa introduction using the original platform identity.
- Temporary website privacy and terms notices.
- Arabic and English, with local images and fonts.

## Editing and preview
Edit the HTML, style.css and app.js directly. Text translations live in data-ar/data-en attributes.
Run `python3 -m http.server 8765` from this directory for a local preview.

## Deployment and rollback
Published using GitHub Pages from main / root. The custom hostname is lambaa.sa.
Only website DNS records may point here. Preserve api.lambaa.sa, mail records, TXT verification and other subdomains.
To restore the original website, restore the recorded A/AAAA/CNAME values at the DNS provider, verify the original server, then remove this Pages custom domain. Never delete the production platform or its data.

Original website identity: Lambaa-dev/Lambaa-Platform, staging commit 153af343b70056673d9c88df8605b1ee2501b511.
Bootcamp dates/contact details originate from Lambaa's supplied materials. Privacy/terms here cover only this temporary informational website, not the original application.
