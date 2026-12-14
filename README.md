# BillSplit

Roommate expenses and chores, with a React + TypeScript client and Express 5 API.
Use Node.js 26 and npm (tested with Node 26.3). Open two terminals at the repo root.

## API

```sh
cd server
npm ci
npm run dev
```

The development command runs `node --watch server.js`. Use `npm start` for a single run.
Open http://localhost:3000/api/health to check for HTTP 200 and `{"status":"ok"}`.
This check works without MySQL. Set `PORT` to override port 3000.
Run `node --test` from `server/` to test the API and calculation utilities.

## Client

```sh
cd client
npm ci
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).
Run `npm run lint` and `npm run build` in `client/` to check the TypeScript app and build `dist/`.
