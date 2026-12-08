# Heartlingz Photobooth

A free-first, tablet-friendly Progressive Web App built from your supplied `index.html`.

## Files
- `index.html` - main photobooth app
- `manifest.webmanifest` - installable app metadata
- `sw.js` - caches the app shell for offline reopening after the first online load
- `icons/` - app icons

## Run it
Camera access requires a secure context. Do not open the hosted app as a plain `file://` page for camera testing.
Host the folder on an HTTPS static host, then open the HTTPS address in Chrome on the tablet.

## Free hosting: GitHub Pages
1. Create a GitHub account and a new **public** repository named `heartlingz-photobooth`.
2. Upload every file in this folder, keeping the `icons` folder.
3. In the repository, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages URL to appear. Open that HTTPS URL on the HONOR Pad 9.
6. In Chrome, use the browser menu → **Add to Home screen** or **Install app** (wording varies).

GitHub Pages supports HTTPS and is available for public repositories on GitHub Free. A custom domain is optional and costs extra.

## First-time setup
1. Open the app and enter Owner Mode (starter PIN: `1234`).
2. Immediately change the owner PIN in Owner Settings → Security.
3. Upload your actual GCash/Maya/bank payment QR in Owner Settings. The app no longer invents a fake payment QR.
4. Turn Paid Booth Mode off while testing.
5. Test camera permission, capture, upload, frame selection, filters, stickers, PNG export, and printing.
6. Set the correct camera facing and mirror options for your tablet.

## Important limitations
- This is a local, single-device app. Settings and keepsakes stay in that browser profile on that tablet. They do not sync to another device or to a cloud account.
- The QR payment screen displays your real uploaded QR but does not verify GCash/Maya payments automatically. An attendant must check the transaction before starting a paid session.
- Cash voucher QR is a local booth-ticket check, not a secure payment gateway or proof of payment.
- The owner PIN is a basic kiosk deterrent, not authentication suitable for sensitive data.
- Printing depends on the Android print service and the printer driver. Confirm the exact 2×3-inch paper profile with your printer before an event.
- Browser storage can be cleared by the user or browser. Export backups regularly. The app keeps only a few recent keepsakes to reduce quota problems.
- Offline reopening is supported after the first successful online load. Google Fonts and the QR generation/scanning libraries are loaded from a CDN and may need internet access; test QR scanning while online before an event.

## Privacy
Photos are processed in the browser. No photo upload server or cloud gallery is included in this free static version. Do not promise guests cloud storage or automatic payment verification.
