# PixelForge v1.0

A responsive, dark-futuristic, static multi-page agency website built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About
- `services.html` — Services
- `portfolio.html` — Portfolio concepts
- `contact.html` — Contact form, email and WhatsApp

## Before publishing
1. Open `js/main.js`.
2. Replace `hello@yourdomain.com` with the real business email.
3. Replace `919876543210` with the WhatsApp number including country code, digits only. Example format for India: `91` + 10-digit mobile number.
4. Check every page and update the business copy to match services you can actually deliver.
5. Portfolio items are clearly marked as concepts. Do not describe them as client work unless they are real and you have permission.

## Run locally
You can open `index.html` directly in a browser. For a local server, open this folder in VS Code and use the Live Server extension, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Contact form behaviour
The contact form uses `mailto:`. It prepares an email in the visitor's configured email app; it does not send automatically and does not store submissions. For a production form that collects submissions online, connect a reputable form backend and publish its privacy notice.

## Free deployment: GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a new public repository, for example `pixelforge`.
3. Upload all files and folders in this project. `index.html` must be at the repository root.
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for the deployment URL shown in the Pages settings. It usually looks like `https://YOUR-USERNAME.github.io/pixelforge/`.

GitHub Pages is static hosting. No server-side code is included in this project.

## Suggested next steps
- Add a favicon and custom logo SVG.
- Replace concept portfolio cards with real work as it becomes available.
- Add a privacy policy if collecting personal information.
- Consider a custom domain after validating demand.
