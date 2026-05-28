# Beach Labs Web

Marketing and legal site for **Beachlabs LLC** — home of [Ghost Mind](https://github.com/mollybeach/ghostmind) (meeting copilot) and [InstaDemo](https://github.com/mollybeach/InstaDemo) (AI demo recorder).

Deploy on Vercel for company site, App Store **Marketing / Support / Privacy** URLs, and product pages.

**Contact:** [admin@beachlabs.app](mailto:admin@beachlabs.app)

## Pages

| Path | Purpose |
|------|---------|
| `/` | Company home — both products |
| `/ghost-mind` | Ghost Mind product + App Store screenshots |
| `/instademo` | InstaDemo product overview |
| `/support` | Support & FAQ (all products) |
| `/privacy` | Privacy policy (Beach Labs) |

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → Import the `beachlabs` repository.
3. **Root Directory:** `.` (repo root)
4. Framework preset: **Vite**
5. Deploy

## Custom domain

Point `www.beachlabs.app` (and apex `beachlabs.app` redirect) in Vercel → Settings → Domains.

| Use case | Example URL |
|----------|-------------|
| Company home | `https://www.beachlabs.app/` |
| Ghost Mind (product site) | `https://ghostmind.io/` |
| Ghost Mind App Store Support | `https://ghostmind.io/support` |
| Ghost Mind Privacy | `https://ghostmind.io/privacy` |
| Ghost Mind overview on Beach Labs | `https://www.beachlabs.app/ghost-mind` |
| InstaDemo (product site) | `https://instademo.io/` |
| InstaDemo Privacy | `https://instademo.io/privacy` |
| InstaDemo overview on Beach Labs | `https://www.beachlabs.app/instademo` |

## App Store screenshots (Ghost Mind)

PNG sources live in `public/app-store/`. Regenerate sizes after adding images:

```bash
cd public/app-store && ./generate-screenshots.sh
```
