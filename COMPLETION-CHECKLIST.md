# Apna Bazaar - Dobian Swabi release checklist

## Completed in this source update
- Owner's Firebase Web App config connected in `src/firebase.ts`.
- Pakistani phone numbers normalized to Firebase E.164 format.
- Firebase Phone Auth flow uses reCAPTCHA and actual `ConfirmationResult.confirm`; no hardcoded/demo OTP.
- Firestore item and worker feeds and creation flows are wired.
- Firebase Storage item/worker image upload is wired.
- Firestore text chat is wired.
- Firebase Hosting config and SPA rewrite added.
- Firestore and Storage security rules included.
- Capacitor Android wrapper configuration included.

## Still requires action in the owner's Firebase Console
- Enable Phone sign-in provider and allow production domain in Authorized Domains.
- Allow Pakistan SMS region and confirm billing/quotas/SMS delivery.
- Create Firestore and Storage resources and deploy the included rules.
- Test OTP delivery and full app flows with a real phone number.

## Not yet implemented / not verified
- In-app WebRTC audio calling (current Audio Call actions use the device phone dialer).
- Chat photo attachments, online/last-seen, read receipts and push notifications.
- Admin moderation, report/block tools, App Check and production privacy/legal review.
- APK compilation/signing and public website deployment.

## Build status
A dependency install was attempted in this environment but timed out. Therefore no successful TypeScript/Vite production build, deployed website, or compiled APK can honestly be claimed from this session. Run the commands in README on a machine with npm network access and Android Studio.


## Storage intentionally deferred
- [x] Remove Firebase Storage SDK initialization and upload calls from the app.
- [x] Keep item and worker listing creation available without uploads.
- [x] Offer optional externally hosted image URL fields.
- [ ] Enable Cloud Firestore (Realtime Database alone does not satisfy the current app data layer).
- [ ] Test phone OTP and Firestore reads/writes on real devices.
- [ ] Build and sign Android APK; deploy website.
