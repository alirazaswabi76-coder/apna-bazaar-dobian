# Apna Bazaar - Dobian Swabi

Responsive React + TypeScript marketplace for the web, with a Capacitor Android wrapper. The UI is based on the seven screenshots supplied by the owner.

## Firebase project connected in source
The public Firebase Web App configuration supplied by the owner is set in `src/firebase.ts` for project `apna-bazar-dobian-swabi`. This is client configuration, not a private service-account credential. Do not add service-account keys to this repository.

## Implemented in this source
- Reference-inspired phone OTP login UI.
- Firebase Phone Authentication using invisible reCAPTCHA and `ConfirmationResult.confirm`; no demo OTP or bypass path.
- Pakistani mobile number normalization to E.164 (`+92...`).
- Firestore user profile creation after successful Firebase phone verification.
- Firestore-backed item and worker listing feeds.
- Firestore-backed item creation without Firebase Storage; an optional externally hosted image URL can be entered.
- Worker registration without Firebase Storage; an optional externally hosted photo URL can be entered.
- Manual seller/worker location entry; no GPS lookup or permission request.
- Owner-only Sold/Available control.
- Firestore one-to-one text chat.
- Phone dialer and WhatsApp links.
- Profile and About page, including the owner contact details supplied by the owner.
- Responsive Home, Search, Add and Profile navigation.
- Firebase Hosting SPA rewrite and Capacitor Android wrapper configuration.

## Required Firebase Console setup
The source cannot switch on cloud products or authorize SMS delivery from code. In the Firebase Console for `apna-bazar-dobian-swabi`:

1. Authentication → Sign-in method → enable **Phone**.
2. Authentication → Settings → Authorized domains → add `localhost` and your eventual website domain.
3. Authentication → SMS region policy → allow Pakistan (`PK`) for the project's intended use. Review quotas and billing as Firebase requires.
4. Cloud Firestore → create the database, then deploy `firestore.rules`. Realtime Database alone is not a replacement for Cloud Firestore in this source.
5. Firebase Storage is intentionally not used in this version; no Storage bucket or billing upgrade is required.
6. Before public launch, enable App Check, review moderation/privacy requirements, and test on real Pakistani mobile numbers. Firebase test numbers are not production SMS.

## Run locally
Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

## Deploy website to Firebase Hosting
Install Firebase CLI and sign in with the account that owns the project:

```bash
npm install -g firebase-tools
firebase login
firebase use apna-bazar-dobian-swabi
firebase deploy --only firestore:rules,storage
npm run build
firebase deploy --only hosting
```

The `firebase.json` file points Hosting to `dist/` and includes an SPA rewrite. A live website URL is created only after successful deployment in the owner's Firebase account.

## Build Android APK
Requires Android Studio, Android SDK, Java toolchain, and network access to install npm packages.

```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```

Then use Android Studio to set the application ID, configure Firebase Android app settings and SHA-1/SHA-256 fingerprints, validate Phone Auth on an actual device, configure a release signing key, and build a signed APK/AAB. The shared web OTP flow uses Firebase's web reCAPTCHA verification; validate it in the Android WebView before release. For native-grade Android Phone Auth, integrate Firebase's native Android Phone Auth through a maintained Capacitor plugin and follow Firebase's Play Integrity requirements.

## Current limitations — not yet production-complete
- Audio Call buttons currently launch the device phone dialer; they are **not** in-app WebRTC calls.
- Chat currently supports real-time text messages only. Photo messages, online/last-seen presence, read receipts and push notifications still require implementation and testing.
- User profile photo upload, listing moderation/review, reporting/blocking, pagination, rate limiting, and admin tools are not implemented.
- Worker and My Items profile shortcuts currently open the relevant listing sections; per-owner filtered management views need further refinement.
- A compiled APK and deployed website are not included in this ZIP. Both require a successful dependency install/build and owner-controlled deployment/signing accounts.

## Data collections
- `users/{uid}`
- `items/{itemId}`
- `workers/{workerId}`
- `chats/{chatId}/messages/{messageId}`

## Security
The supplied Firestore and Storage rules are a starting point. Review them against your exact production needs before public launch. Public listing reads and authenticated owner writes are allowed; chat messages require chat membership. Do not rely on client-side checks alone for business-critical moderation or abuse prevention.


## No-Storage mode
Firebase Storage imports and upload calls have been removed. Item and worker listings save text data to Cloud Firestore. Photo fields accept optional externally hosted image URLs; local file uploads are disabled until Storage is enabled later. Chat photo attachments are not available in this mode.

## Build APK from a phone (GitHub Actions)
This project includes `.github/workflows/android-apk.yml`. Upload the contents of this folder (including the hidden `.github` folder) to a GitHub repository. Open the repository's **Actions** tab, select **Build Apna Bazaar Android APK**, and run the workflow. Download the `apna-bazaar-debug-apk` artifact from the successful run, extract it, and install `app-debug.apk` on an Android phone. The workflow creates the native `android/` project with Capacitor and runs Gradle on GitHub's cloud runner. See `MOBILE-APK-GUIDE-UR.md` for phone-by-phone instructions. This creates a debug APK, not a Play Store release build. Firebase Phone Auth/reCAPTCHA must be tested on a real Android device before public use.
