# FileFetch Download Website

Static download website for **FileFetch**, a local-first Windows desktop application for personal use.

Built with plain HTML, CSS, and minimal vanilla JavaScript — zero build step and zero external CDN dependencies.

## Project Structure

- `index.html` — Main landing page (header, hero + product screenshot, how it works + static illustrative example, setup & FAQ, hardware requirements, final download section, footer, and full-size screenshot lightbox)
- `docs.html` — Complete user guide covering installation, workspaces, file formats & statuses, offline Search, Ask mode & citations, Ollama model setup, privacy, and troubleshooting
- `styles.css` — Responsive styles aligned with the FileFetch desktop visual identity (deep navy, restrained teal accent, cool gray backgrounds, white surfaces)
- `release-config.js` — **Single source of truth** for all download buttons, release metadata, checksums, and optional links
- `app.js` — Applies `release-config.js` to the page and handles the keyboard-accessible screenshot preview and checksum copy button
- `assets/` — Brand icon (`app-icon.png`), favicon (`favicon.ico`), and public-safe desktop screenshot (`filefetch-screenshot.png`)
- `releases/` — Local copy of the Windows installer (`FileFetch-Setup-1.0.0.exe`)
- `LICENSE.txt` — Software License & Privacy Notice (MIT License)

## Local Preview

Because the site is pure static files, serve it with any local HTTP server from this folder:

```powershell
# Using Python (built-in)
python -m http.server 8080
```

Then open `http://127.0.0.1:8080` in your browser.

*(Or with Node.js: `npx serve .`)*

## Updating Release Details

Edit **`release-config.js`** (`window.FILEFETCH_RELEASE`). Every download button, release metadata line, setup package label, SHA-256 verification box, and optional footer link updates automatically from this single object:

```js
window.FILEFETCH_RELEASE = {
  artifactUrl: "https://github.com/affanfarrukh/filefetch/releases/download/v1.3.0/FileFetch-Setup-1.3.0.exe",
  fileName: "FileFetch-Setup-1.3.0.exe",
  version: "1.3.0",
  fileSize: "24.0 MB",
  fileType: "Windows Installer (.exe)", // or "Portable ZIP (.zip)"
  packageKind: "installer",             // "installer" | "zip" | ""
  supportedWindows: "Windows 10 & 11 (64-bit)",
  checksumSha256: "C7B6D6579A29A836C75B21E877EA2A2BF4BEA0334AF42723DA2197EC5A55DC93",
  releaseNotesUrl: "https://github.com/affanfarrukh/filefetch/releases/tag/v1.3.0",
  supportUrl: "", // optional real URL (omitted when blank)
  licenseUrl: "./LICENSE.txt",
  licenseLabel: "MIT License",
};
```

### Replacing the Installer or Switching to a Hosted URL

1. **Self-hosted in this site:** Place the new `.exe` or `.zip` inside `releases/`, update `artifactUrl`, `fileName`, `version`, `fileSize`, `fileType`, `packageKind`, and `checksumSha256` in `release-config.js`.
2. **External release host (recommended for GitHub Pages / Netlify / Cloudflare Pages):** Upload the installer to GitHub Releases (or object storage), paste its direct HTTPS URL into `artifactUrl`, and optionally remove the binary from `releases/` to keep your web repo lightweight.

Compute the SHA-256 checksum on Windows PowerShell with:

```powershell
Get-FileHash .\releases\FileFetch-Setup-1.0.0.exe -Algorithm SHA256
```

### Disabling Downloads ("Coming Soon" State)

Set `artifactUrl: ""` in `release-config.js`. All download buttons automatically switch to **"Download coming soon"** and become disabled. Leave any unverified metadata field (such as `version`, `fileSize`, `supportedWindows`, or `checksumSha256`) as `""` to omit it from the page.

### Updating the Product Screenshot

Replace `assets/filefetch-screenshot.png` with any updated public-safe screenshot (keeping personal usernames and local folder paths masked).

## Deployment

Deploy the directory as a static site on any static host:

- **GitHub Pages:** Push this folder to a repository and enable Pages from the root branch (for files larger than 100 MB or cleaner git history, host the `.exe` on GitHub Releases and set `artifactUrl` to the release download URL).
- **Cloudflare Pages / Netlify / Vercel:** Connect the repository with no build command and `.` as the publish directory.
- **Any static web server (Nginx, Caddy, IIS, S3):** Upload all files preserving the `assets/` and `releases/` folders.
