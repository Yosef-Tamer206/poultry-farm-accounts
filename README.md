# Poultry Farm Accounts (حسابات الدواجن)

Arabic web app for keeping a poultry farm's accounts: feed, fuel, workers, construction costs, store purchases and cash movement, with a running total for each section.

**Live demo:** https://yosef-tamer206.github.io/poultry-farm-accounts/

## Features

- A page for each cost area: feed, fuel, workers, construction, store purchases and cash
- Add, edit and delete entries, with totals recalculated as you go
- Data saved in the browser, so a refresh keeps the numbers
- Full RTL Arabic interface

## Tech Stack

- HTML5, CSS3
- Vanilla JavaScript; the main screen is a prebuilt bundle, and each extra section is its own small script
- Cairo font (Google Fonts)

## Project Structure

```
index.html
css/main.css          main app styles
css/extras.css        styles for the extra sections
js/main.js            main app bundle
js/x-store.js         store purchases
js/x-workers.js       workers and wages
js/x-construction.js  construction costs
js/x-feed.js          feed
js/x-fuel.js          fuel
js/x-cash.js          cash movement
js/x-ui.js            shared UI helpers
js/x-shell.js         adds the extra sections to the layout
```

## Run Locally

```bash
git clone https://github.com/Yosef-Tamer206/poultry-farm-accounts.git
cd poultry-farm-accounts
```

Open `index.html` in a browser.

## Notes

- Everything is stored in the browser's `localStorage`. There is no backend or sync, so data does not follow you to another device.
- This is the web version. The Flutter app version lives in `poultry-accounts-app`.
