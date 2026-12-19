# Heartlingz Photobooth · Cloud-ready v3

A free-first, tablet-friendly Progressive Web App adapted from your supplied `index.html`.

## Included
- Existing photo booth capture, frame, editor, keepsake export and print workflow
- Free + paid session mode selection
- GCash, Maya and cash payment choices, with separate GCash/Maya QR uploads
- Supabase owner sign-in and private cloud backup of finished photostrips
- Private cloud gallery with temporary signed photo links
- Local tablet gallery remains available when cloud is not connected
- PWA manifest, icons and offline app-shell caching

## Important before public use
- Starter local Owner PIN is `1234`. Change it in Owner Settings → Security.
- GCash/Maya QR payments are **not automatically verified**. The attendant must inspect the actual transaction in the payment app before confirming.
- Cash voucher scanning is a local ticket check, not payment gateway verification.
- Supabase cloud upload requires your own free Supabase project, owner account, and one-time SQL setup. Until configured, local tablet saving still works.
- The cloud upload stores the finished JPEG photostrip, not all original camera photos or Live Photostrip video.
- Supabase Free currently includes 1 GB file storage, 500 MB database, and 5 GB egress; free projects pause after one week of inactivity. Check current limits before an event: https://supabase.com/pricing
- This is an early implementation. Test with sample photos and a non-public event before relying on it for customer sessions. Camera and printer hardware were not physically tested here.

## 1. Host the app for free
Camera access requires HTTPS. A local `file://` page is not suitable for camera testing.

1. Create a public GitHub repository named `heartlingz-photobooth`.
2. Upload all files from this folder, including `icons/` and `supabase-setup.sql`.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Open the generated HTTPS address in Chrome on your Android tablet.
6. Use Chrome's menu → **Install app** or **Add to Home screen**.

## 2. Create the free Supabase project
1. Visit https://supabase.com and create a free project.
2. In **Project Settings → API**, copy the Project URL and the **publishable key** (or legacy `anon` key).
3. Never use or paste the `service_role` / secret key into this app. It bypasses Row Level Security.
4. Open **SQL Editor → New query**. Copy all contents of `supabase-setup.sql`, run it, and confirm it completes.
5. Open **Authentication → Users** and create/invite an owner account with an email and password. Use that account only for the studio owner.
6. If email confirmation is enabled, confirm the owner email before signing in.

## 3. Connect the tablet
1. Open Heartlingz and enter Owner Mode with your local PIN.
2. Open **Cloud & Payments**.
3. Paste the Supabase Project URL and publishable/anon key.
4. Enter the owner email and password, then tap **Save & Connect**.
5. When the status says connected, finish a test session. The finished JPEG strip should upload to the private bucket.
6. Return to **Cloud & Payments → Refresh gallery** to see cloud keepsakes.

The app stores the project URL and publishable key in this browser's local settings. The owner password is not saved by the app; Supabase's client handles its sign-in session. Use a strong password and keep the tablet physically secured.

## 4. Configure payments and sessions
1. In **Cloud & Payments**, choose **Free + Paid sessions** (default), **Free only**, or **Paid only**.
2. Enable the payment methods you actually accept.
3. Upload your real GCash QR and Maya QR images separately.
4. Test each option. An attendant must verify payment in GCash/Maya before tapping the confirmation button.
5. Cash flow currently checks the booth's Heartlingz cash voucher QR. The attendant should issue/scan the studio ticket only after receiving cash.

## Privacy and limitations
- The Supabase bucket is private. RLS policies limit photo and record access to the signed-in owner account.
- The tablet's local keepsake gallery remains separate from the cloud gallery. Cloud backup is for the finished JPEG strip only.
- Signed cloud photo links expire after one hour. Refresh the gallery to generate new links.
- No customer-facing online gallery or public guest download link is included in this version.
- Do not store sensitive customer information in the session metadata. Obtain permission before keeping or sharing guest photos, and set a clear retention/deletion policy.
- Free Supabase projects may pause after inactivity and do not include automatic database backups. Keep periodic local exports and test cloud access before events.
- Cloud sign-in and upload require internet. Local camera/editing can continue without cloud, but no cloud backup will occur until connectivity returns. Failed uploads are not automatically queued for later retry; use a manual re-finish/re-upload workflow or keep local backups.
- Android camera permissions, tablet camera behavior, and printer output must be tested on the actual HONOR Pad 9 and the printer model you eventually buy.

## Custom photostrip frames (v4)
- Upload any number of frame PNGs in Owner > Design. Make the photo areas **transparent** (any shape, any count, tilted is fine).
- The booth reads the windows by itself, sets the number of shots to match the frame, and the camera guide shows the window shape.
- Fallback: frames with big pure-white boxes instead of transparency are also detected.
- Frames are shrunk to 600px wide and stored as WebP so many frames fit in browser storage.
- "Caption" is Off by default per frame (frames have their own artwork); switch it On per frame in Owner > Design. "↻" re-scans a frame.

## v5: offline + permanent keepsakes
- Keepsakes are stored in the tablet's IndexedDB (full 600x1800 strip, photos, optional live motion) and stay until the owner deletes them. The old "keep last 3" limit is gone; the auto-delete slider was removed.
- Owner > Keepsakes: search by code, Reprint, Save, Live, Delete per item. Owner > Data: storage meter, ZIP backup/restore (also old .json backups), offline readiness + "Prepare for offline now".
- Fonts/QR libraries are cached by the service worker after the first online visit (or bundle them in /vendor, see vendor/README.txt).
- Cash vouchers are one-time codes (Owner > Guest Flow > View / Print QR > New voucher).
- Owner PIN is hashed; starter PIN 1234 must be changed on first owner login; 5 wrong tries lock the keypad.
- Cloud (Supabase) is optional and off by default; failed uploads retry automatically when internet returns.

## Live photostrip video
- Downloads as **MP4** (H.264) on Chrome for Android and any browser that can record it. Only if a browser cannot record MP4 does it fall back to WebM, and it says so.
