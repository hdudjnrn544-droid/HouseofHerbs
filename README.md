# House of Herbs

React, Vite, and Express storefront with a local SQLite-backed account service.

## Run locally

```sh
npm install
npm run dev
```

`npm run dev` starts the Vite website and Express API together. Open the URL printed by Vite. SQLite creates `data/houseofherbs.sqlite` on first run; the database directory is excluded from Git.

## Accounts and database

- Sign up with a name, email, and password of at least 10 characters.
- Passwords are stored as scrypt hashes. Login sessions use random, HttpOnly, SameSite cookies and expire after 30 days.
- To store the SQLite database somewhere else, set `SQLITE_PATH` to an absolute file path. Set `API_PORT` to change the API port from `3001`.
- Account recovery and email verification are not configured.

## Build, tests, and lint

```sh
npm run build
npm test
npm run lint
```

## Hosting

The current GitHub Pages workflow only deploys static files and cannot run Express or SQLite. To make accounts available to visitors, build and run the Node server on a host with persistent disk storage for SQLite (`npm run build`, then `NODE_ENV=production npm start`). The server serves the built app under `/HouseofHerbs/` and its API from the same origin. Deploying the existing GitHub Pages site alone will not provide working account storage.
