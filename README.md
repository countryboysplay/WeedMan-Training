# Weed Man technician training

Live site: https://countryboysplay.github.io/WeedMan-Training/

A phone-first training and field ID page. After the first visit it works without signal.

## Files

- `index.html`: the whole site, with photos built in
- `sw.js`: saves the site on each phone for offline use
- `manifest.webmanifest` and `icon-*.png`: Home Screen name and icon

## Updating

Replace the files on the `main` branch. Phones download the new version in the background and show it the next time the site is opened.

Results and feedback emails go to the address in `TRAINER_EMAIL` in `index.html`. `TRAINER_PHONE` is blank, so people pick who to text.

Photo credits and licenses are listed on the site's home screen.
