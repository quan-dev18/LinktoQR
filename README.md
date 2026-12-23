# LinktoQR

A fast, friendly, open-source web app that turns any link into a beautiful QR code — right in your browser.

- **Instant**: QR updates as you type
- **Customizable**: colors, dot styles, corner styles, gradient, and a center logo
- **Private**: everything runs locally in your browser (no link is sent to a server)
- **Bilingual**: English & Vietnamese (EN/VI)
- **Open source**: simple static site, easy to fork and host

## Demo

After enabling GitHub Pages (see below), your site will be available at:

`https://<your-username>.github.io/<your-repo>/`

## Features

- Paste any URL and get a QR code instantly
- Customize:
  - Dot style (rounded, dots, classy, square, etc.)
  - Corner frame & corner dot style
  - Foreground/background colors
  - Optional gradient
  - Optional center logo (PNG/JPG/SVG/WebP) with size and margin controls
- Download as **PNG** or **SVG**
- The generated QR encodes the **exact link you entered** (so scanning it opens that link)
- Works as a static site (no build step required)

## How it works

This project is a small static web app:

- `index.html` — markup
- `styles.css` — styling
- `app.js` — UI logic and QR generation
- Uses the [`qr-code-styling`](https://github.com/kozakdenys/qr-code-styling) library via CDN to render customizable QR codes in the browser.

No backend. No tracking. Your link and logo never leave your device.

## Run locally

Because this is a static site, you can run it with any simple static server.

### Option A: Python (if installed)

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

### Option B: Node (if installed)

```bash
npx serve .
```

### Option C: VS Code

Use the "Live Server" extension and open `index.html`.

> Tip: Opening `index.html` directly as a file also works in most browsers, but using a local server is recommended.

## Deploy (GitHub Pages via CI/CD)

This repo includes a GitHub Actions workflow that deploys the site to **GitHub Pages** on every push to `main` (or `master`).

### 1. Push the code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: LinktoQR"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Open **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**

The workflow at `.github/workflows/deploy.yml` will publish the site automatically. After the first successful run, your site URL will appear in the workflow output and in the Pages settings.

## Configure the GitHub link in the header

The header/footer GitHub buttons try to auto-detect your repo URL when hosted on GitHub Pages.  
For other hosting (or to be explicit), set the repo URL by adding this to `index.html` inside `<head>`:

```html
<meta name="github-repo" content="https://github.com/<your-username>/<your-repo>" />
```

## Customization notes

- Default language is auto-detected (Vietnamese if the browser language starts with `vi`, otherwise English). The user's choice is saved in `localStorage`.
- The QR encodes the exact text in the input (trimmed). For best scan reliability, use a full URL including `https://`.
- When a logo is added, the QR uses a higher error-correction level for better scannability.

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml   # GitHub Pages CI/CD
├── app.js               # App logic
├── favicon.svg          # Icon
├── index.html           # Main page
├── styles.css           # Styles
├── LICENSE
└── README.md
```

## Tech

- Plain HTML / CSS / JavaScript (no framework, no build)
- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) (MIT) for QR rendering

## License

[MIT](./LICENSE) — feel free to use, modify, and share.
