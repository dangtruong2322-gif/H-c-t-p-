Learning Platform (Backend + Frontend) - Demo (VN/EN)
---------------------------------------------------

This archive contains two folders: /server and /client.

Quick start (recommended):

1. Open two terminals.

2. Start server:
   cd server
   npm install
   npm start
   Server runs at http://localhost:5000

3. Start client:
   cd client
   npm install
   npm run dev
   Client runs at http://localhost:5173 (Vite) or http://localhost:3000 depending on environment.
   The client proxies API calls to /api/* (when using same origin during production).

Notes:
- The server uses lowdb (file db) with sample data in server/data/db.json.
- For production, replace lowdb with MongoDB/Postgres and secure environment variables.
- Language: UI strings included in src/i18n (vi.json, en.json) — simple placeholders.

Enjoy!
