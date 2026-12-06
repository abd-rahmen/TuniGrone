# TuniGrön: Sauve la Décharge
 
*La carte qui verdit à chaque tri.*
 
TuniGrön is an educational waste-sorting game set in Tunisia. You sort items on a conveyor belt into the right bin, turn the sorted material into recycled goods in a workshop, deliver orders to cities across the country, and watch the map of Tunisia turn green as you go. The interface is in French and Arabic, and the whole game runs offline.
 
It was built by Vaga Team (ISET Béja and ISLAIB Béja) for the Green Hackathon.
 
<p>
  <img src="public/assets/aistudio/03_Ecran_Carte_Tunisie_9x16_HD_070cce9a.png" alt="Map of Tunisia design mockup" width="200" />
  <img src="public/assets/aistudio/05_Ecran_Gameplay_Tapis_Roulant_9x16_HD_72cf5d58.png" alt="Conveyor belt gameplay design mockup" width="200" />
  <img src="public/assets/aistudio/04b_Ecran_Atelier_Eco_Ile_9x16_HD_3613d516.png" alt="Eco-island workshop design mockup" width="200" />
</p>
 
These are design mockups from the project's `public/assets/aistudio` folder, not screen captures of the running app.
 
## How the game works
 
The app has four tabs: Carte, Atelier, Stock and Défi. Zitouna, the olive-themed mascot, gives tips on every tab.
 
### Carte and the sorting game
 
The map splits Tunisia into three regions (Nord, Centre, Sud). Each region has five levels tied to real cities, from Béja, Bizerte and Tunis in the north to Gabès, Tozeur and Tataouine in the south. A level sends a set number of items down a conveyor belt, and you drop each one into one of five bins: Papier, Plastique, Verre, Organique, or Sauver for food that is still good, such as bread. Each region adds its own twist:
 
- Nord, "Rush Ramadan": a faster belt and loaves of bread that must be saved, not thrown into the organic bin.
- Centre, "Compostage Pur": half the items are organic, and a purity gauge drops every time something non-organic lands in the compost bin.
- Sud, "Renaissance Oasis": at 33%, 66% and 100% progress, collection points and palm trees appear on the southern map.
 
You have a limited number of lives and build a combo with consecutive correct sorts. A wrong or missed item shows which bin it belonged in. Three boosters (magnet, slow motion, shield) are available during play, and a training mode lets you practice without losing lives. The catalogue holds over 60 items, many of them Tunisian products such as Rigouta tubs, olive-oil bottles, Makroudh boxes and date pits.
 
### Atelier and Stock
 
Sorted material lands in your stock. In the Atelier you turn it into three products:
 
| Product | Ingredients |
|---|---|
| Compost | 5 organic |
| Plastic granules | 5 plastic |
| Eco-pack | 3 paper and 3 glass |
 
Each region has a factory: a plastics plant in the north, a glass foundry in the centre and a biodigester in the south. Upgrading a factory adds 10% per level to regional orders. Orders come in standard, express and major tiers, include a distance bonus and pay in TND. The Stock tab also holds the waste catalogue, where an entry unlocks the first time you sort that item, and three mega projects (Bizerte marine, Kairouan green, Tozeur solar) that show up on the map once built.
 
### Défi
 
- Ten achievement medals.
- Three daily missions that fill a streak chest with boosters.
- The Houma ranking between schools. Every correct sort adds one point to your team (ISET-BEJA, ISLAIB-BEJA or LYCEE-BAB-EL-BHAR).
- A 10-question quiz taken before and after playing. The second attempt unlocks after 50 sorted items, and the screen shows the score difference.
- A field for codes from real campus sorting bins, plus campus rewards (café, bus ticket and library coupons) bought with in-game dinars.
- A downloadable certificate (PNG) and a CSV export named `Rapport-Municipal-ANGED-TuniGron.csv`.
 
## Getting started
 
You need Node.js and npm.
 
```bash
npm install
npm run dev
```
 
The dev server runs at `http://localhost:3000`. Other scripts:
 
```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # type check with tsc --noEmit
```
 
`.npmrc` sets `legacy-peer-deps=true`, and `postinstall` runs `scripts/fix-metro-exports.cjs` for the Expo setup.
 
## Install as a PWA
 
`public/manifest.webmanifest` and the service worker `public/sw.js` cache the app shell, so the game works without a connection once it has loaded.
 
- Android and desktop Chrome: open Paramètres & Crédits from the gear icon and tap the install button, or use the install icon in the address bar.
- iOS Safari: tap Share, then "Sur l'écran d'accueil".
 
## Native builds
 
### Capacitor
 
`capacitor.config.ts` holds the app ID (`tn.vagateam.tunigron`) and `webDir: "dist"`. The Capacitor packages are not in `package.json`, so install them first:
 
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run build
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
```
 
### Expo Go (SDK 58)
 
`app.json`, `expo-entry.js`, `ExpoGoApp.js` and `src/dom/TuniGronDom.tsx` (a `'use dom'` component) wrap the web build for Expo. `scripts/build-expo-bundle.mjs` inlines the Vite output into a single offline bundle.
 
```bash
npm run expo:start     # build the bundle, then start Expo with a QR code
npm run expo:tunnel    # same, over a tunnel when the phone is on another network
```
 
Scan the QR code with Expo Go on Android or iOS.
 
### Android APK with EAS
 
`eas.json` defines `preview`, `apk` and `production` profiles that output an APK, plus an `ios-simulator` profile.
 
```bash
npx eas build --profile apk --platform android
```
 
## Tech stack
 
React 19, TypeScript, Vite, Tailwind CSS 4 and lucide-react for the web app. Sound effects come from the Web Audio API and haptics from `navigator.vibrate` or `expo-haptics` (`src/audio`). Expo, React Native and `react-native-webview` handle the Expo Go build. Game state lives in one reducer in `src/store/gameStore.tsx`.
 
## Project structure
 
```
src/
  App.tsx            splash screen, tab routing
  screens/           Carte, Arcade, Atelier, Stock, Défi
  components/        HUD, tutorial, settings, Zitouna widget
  data/items.ts      waste items, levels, recipes, factories, orders, achievements
  store/             game state and persistence
  i18n/strings.ts    French and Arabic text
  art/               SVG art for items, icons and the mascot
  audio/             sound effects and haptics
  dom/               Expo DOM wrapper
public/              manifest, service worker, mockup images
scripts/             Expo bundle and Metro fix scripts
```
 
## Data and limits
 
- Progress is saved in `localStorage` under the key `tunigron.v2`. The game has no backend.
- Team rankings, regional orders and municipal statistics are local demonstration data.
- Map data comes from OpenStreetMap contributors (ODbL).
- Source files carry an Apache-2.0 SPDX header. 
