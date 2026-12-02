# maskini-site

Download page for **Maskini**, served at <https://maskin.gomezganishaba.me>.

Plain static HTML/CSS/JS: no build step, no dependencies. Vercel serves it as is.

```
index.html        the page
styles.css        all styling (Titan One font, the game's palette)
main.js           wires download buttons, device hints (iPhone note, desktop QR)
config.js         ← version, APK link, size, SHA-256. The only file to edit per release
vercel.json       security and cache headers
404.html          "Wrong turn!" page
assets/           logo, icons, character art, QR code, font (Titan One, OFL)
```

## Deploy on Vercel (one time)

1. Push this folder to a GitHub repo, e.g. `GomezganiShaba/maskini-site`.
2. Vercel → **Add New → Project** → import the repo. Framework preset: **Other**. Leave the build command and output directory empty.
3. Project → **Settings → Domains** → add `maskin.gomezganishaba.me`.
4. At your DNS provider for `gomezganishaba.me`, add the record Vercel shows, normally:

   | Type  | Name     | Value                  |
   |-------|----------|------------------------|
   | CNAME | `maskin` | `cname.vercel-dns.com` |

   If the domain's nameservers are already Vercel's, the subdomain is added automatically.

Every push to `main` redeploys.

## Publish a new APK

APKs are too large for git (GitHub's limit is 100 MB per file), so they go in **GitHub Releases**:

1. Build the APK in Unity (`Builds/Android/Maskini-<version>.apk`).
2. Rename it to exactly **`Maskini.apk`**.
3. GitHub → this repo → **Releases → Draft a new release**, tag `v0.2.0`, attach `Maskini.apk`, publish.
   (The repo must be **public**, or the download link won't work for visitors.)
4. Edit `config.js`: `version`, `sizeMB`, `released`, and `sha256` (`sha256sum Maskini.apk`). Commit and push.

`config.js` points at `.../releases/latest/download/Maskini.apk`, which always serves the newest release, so the link itself never changes.

## Local preview

```
python -m http.server 8000
```
then open <http://localhost:8000>.
