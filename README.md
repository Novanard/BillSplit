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

## MySQL 8.4.13 LTS

From `server/`, run `mysql -u root -p`. Run this once for a fresh database.
Replace the example password before running the SQL.

```sql
CREATE DATABASE billsplit CHARACTER SET utf8mb4;
USE billsplit;
SOURCE schema.sql
CREATE USER 'billsplit'@'localhost' IDENTIFIED BY 'replace-with-random-password';
GRANT SELECT, INSERT, UPDATE, DELETE ON billsplit.* TO 'billsplit'@'localhost';
SELECT @@datadir;
```

Copy `server/.env.example` to `server/.env` and set two values.

- `DB_PASSWORD` is the password you chose for the `billsplit` user.
- `DB_PUBLIC_KEY` points to `public_key.pem` inside the folder printed by
  `SELECT @@datadir`. Use an absolute path or a path relative to `server/`.

Restart the API after editing `.env`. Keep this file out of Git.

The sample apartment has three roommates. Dani is the admin. Shira has paid
her share of the groceries and Omer still owes Dani 33.33 shekels.
The demo accounts use the password `Roommates!2026` for local testing only.
