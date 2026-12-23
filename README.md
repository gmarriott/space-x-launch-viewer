# SpaceX App

This is a create React application that consumes data from [Launch Library 2](https://thespacedevs.com/llapi). The application retrieves historic and future SpaceX launches and presents them in a list view.

## Launch data

The free Launch Library 2 API allows 15 requests an hour per IP address, so the app does not call it directly. It reads `launches.json`, which is served with the site.

- **Local development:** run `npm run fetch-launches` once before `npm start`. No API key is needed.
- **Live site:** the `Update launch data` GitHub Action refreshes the file on the `gh-pages` branch every 6 hours.
- **Deploying:** `npm run deploy` downloads the data before building.

Run `npm run test:data` to test the data mapping.
