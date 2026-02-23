# Tofu Likes Sea Creatures — Community

Full social platform + sea-creature community hub.

## Run locally
1. Open this folder in VS Code.
2. Open the built-in terminal (Terminal → New Terminal).
3. Run:

```bash
npm install
npm run dev
```

4. Open `http://localhost:3000` in your browser.

## Notes
- Accounts are username + password (no email).
- First account created becomes admin.
- Data is stored in `sea_creatures.json` in this folder.

## Deploy On Render (Free)
1. Push this folder to a GitHub repo.
2. In Render, click `New` -> `Blueprint`.
3. Connect your GitHub repo and select it.
4. Render will detect `render.yaml` and create the service.
5. Deploy, then open the generated `onrender.com` URL.

Render config used:
- `buildCommand`: `npm install`
- `startCommand`: `npm start`
- `JWT_SECRET` is auto-generated.

## Important Production Caveat
- This app currently stores data in `sea_creatures.json` and uploads in `public/uploads`.
- On free cloud deploys, local disk is not a durable database strategy.
- For real persistence, migrate data and uploads to managed services (for example: Postgres + object storage).
