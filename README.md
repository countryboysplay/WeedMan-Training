# Weed Man technician training

Live site: https://countryboysplay.github.io/WeedMan-Training/

A phone-first training and field ID page. After the first visit it works without signal.

## Files

- `index.html`: the whole site, with photos built in
- `sw.js`: saves the site on each phone for offline use
- `manifest.webmanifest` and `icon-*.png`: Home Screen name and icon

## Updating

Replace the files on the `main` branch. Phones download the new version in the background and show it the next time the site is opened.

To address the Text and Email buttons to a trainer, fill in `TRAINER_PHONE` and `TRAINER_EMAIL` in `index.html`. Both are visible to anyone who opens the site.

Photo credits and licenses are listed on the site's home screen.
