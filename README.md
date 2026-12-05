# TuniGrön - Sauve la Décharge
**"The map that turns green with every sort"**.

Educational mobile game (React + TypeScript + Tailwind CSS) 100% offline, installable as a PWA and ready to be compiled into a native Android / iOS app with Capacitor.

---

## 1. Development Start (Run)

```bash
npm install
npm run dev
```
The application starts at `http://localhost:3000`.

## 2. Production Build (Build)

```bash
npm run build
npm run preview
```
The optimized static folder is generated in `dist/`.

## 3. Installation as a PWA (Progressive Web App)

- The file `/public/manifest.webmanifest` and the Service Worker `/public/sw.js` cache the App Shell for **100% offline** operation.
- **Android / Chrome Desktop**: Open the **Paramètres & Crédits** menu (gear icon at the top right) and tap **"Installer TuniGrön sur l'écran d'accueil"** (or use the install icon in the address bar).
- **iOS Safari**: Tap the **Share** button, then **"Sur l'écran d'accueil"**.

## 4. Native Mobile Packaging with Capacitor

The file `capacitor.config.ts` is preconfigured at the project root (`appId: "tn.vagateam.tunigron"`, `webDir: "dist"`).

```bash
# 1. Install the Capacitor packages
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios

# 2. Build the web application
npm run build

# 3. Add the Android / iOS platforms
npx cap add android
npx cap add ios

# 4. Sync the build into the native project
npx cap sync

# 5. Open in Android Studio or Xcode
npx cap open android
```

---

## 5. Running on Expo Go (SDK 58)

The project is preconfigured for **Expo Go SDK 58** via `app.json` (`"sdkVersion": "58.0.0"`), `expo-entry.js`, `ExpoGoApp.js`, `src/dom/TuniGronDom.tsx` (`'use dom'`) and the offline standalone bundle generator `scripts/build-expo-bundle.mjs`.

```bash
# 1. Install the Expo Go dependencies (in your local mobile environment)
npm install expo react-native react-native-webview

# 2. Generate the 100% offline standalone bundle and launch Expo Go (QR Code)
npm run expo:start

# Or in Tunnel mode if your phone is not on the same Wi-Fi:
npm run expo:tunnel
```

Then scan the QR Code from the **Expo Go (SDK 58)** app on Android or iOS.

---

## Credits & Data
- **Map**: Map data © OpenStreetMap contributors (ODbL)
- **Transparency**: The team rankings, regional orders and municipal statistics are local demonstration simulations persisted under the key `localStorage["tunigron.v2"]`.
