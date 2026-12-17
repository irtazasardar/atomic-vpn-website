# Atomic VPN — Website

The official website for **Atomic VPN** (Android VPN app): *"Unlock the Internet. At the Speed of an Atom."*

Plain static site — HTML/CSS/JS only, **no build step**, no external CDNs or fonts. Fast and self-contained, ready for Cloudflare Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page: hero with animated atom, features, how it works, Free vs Premium, locations, FAQ, support |
| `privacy.html` | Privacy Policy (use this URL in Play Console + AdMob) |
| `terms.html` | Terms of Service |
| `delete-account.html` | Account deletion page (use this URL in Play Console Data Safety form) |
| `app-ads.txt` | AdMob app verification file — must stay at the domain root |
| `404.html` | Branded not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles (dark bluish cosmic theme, matching the app) |
| `script.js` | Atom animation, mobile menu, footer year |
| `favicon.svg` | Atom favicon |

## Deploy on Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**, pick the repo.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (the repo root)
4. Deploy. Then add your custom domain under the project's **Custom domains** tab.

That's it — every push to the repo redeploys automatically.

## ⚠️ Placeholders to replace before launch

Search the project for `TODO` and `example` to find them all:

- [ ] **Support email** — `support@atomicvpn.example` appears in `index.html`, `privacy.html`, `terms.html`, `delete-account.html`. Replace with the real support email everywhere.
- [ ] **AdMob publisher ID** — in `app-ads.txt`, replace `pub-XXXXXXXXXXXXXXXX` with your real ID (AdMob console → Apps → app-ads.txt shows your exact line). Keep the file at the domain root: `https://yourdomain/app-ads.txt`.
- [ ] **Google Play link** — the hero "Coming soon on Google Play" button in `index.html` currently points to `#support`. After launch, point it to the real Play Store listing and change the label to "Get it on Google Play".
- [ ] **Premium price** — shown as "Rs 499/month" (planned launch pricing). Confirm the real price in `index.html` and remove the "may change" note once final.
- [ ] **Server locations** — Netherlands/Germany/US are marked "Coming soon". Update badges as servers go live.
- [ ] **Dates** — Privacy Policy and Terms say "Last updated: December 17, 2026". Update when you edit them.

## Play Console / AdMob URLs

Once deployed on your domain, use:

- **Privacy policy URL:** `https://yourdomain/privacy.html`
- **Account deletion URL:** `https://yourdomain/delete-account.html`
- **Developer website:** `https://yourdomain` (list this in the Play store listing so AdMob can find `app-ads.txt`)

## Notes

- Design matches the app: dark bluish cosmic theme (`#03081A`), cyan `#00E0FF` / purple `#8B3DFF` neon, nebula clouds, glowing atom.
- The atom animation respects `prefers-reduced-motion`.
- Keep claims honest: no fake server counts or user numbers. Update locations/pricing only when they're real.
