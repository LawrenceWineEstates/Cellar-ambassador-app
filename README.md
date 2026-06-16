# Lawrence Wine Estates — Private Cellar Selections (Client App)

The client-facing app an ambassador shares with their clients. It presents the
monthly offering, full brand/estate stories, and lets the client choose wines
and complete an order through the secure RedChirp form.

**There is no commission shown anywhere in this app** — it is purpose-built for
clients.

## Run locally
```bash
npm install
npm run dev
```

## Host on Replit (via GitHub)
1. Unzip locally (don't upload the .zip itself to GitHub — it won't unpack).
2. Create a GitHub repo, **Add file → Upload files**, drag in everything.
3. In Replit: **Create → Import from GitHub**, paste the repo URL.
4. Press **Run**, then **Deploy** for a permanent URL.

Or import this .zip straight into Replit (it auto-unpacks zips).

## Things to set
- **RedChirp field key.** In `src/App.jsx`, set `ORDER_FIELD_KEY` to the exact
  "unique name" of the *Please list your requested wines below* field.
- **Monthly offer.** Update the `PRODUCTS` array each month.
- **Estate logos.** Add official art under `ESTATE_LOGO_SRC` to replace the
  typographic wordmarks.
