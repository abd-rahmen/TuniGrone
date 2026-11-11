# TuniGrön - Sauve la Décharge
**"La carte qui verdit à chaque tri"**  
Conçu par **Vaga Team (ISET Béja & ISLAIB Béja)** pour le **Green Hackathon**.

Jeu mobile éducatif (React + TypeScript + Tailwind CSS) 100% hors-ligne, installable en PWA et prêt à être compilé en application native Android / iOS avec Capacitor.

---

## 1. Démarrage en développement (Run)

```bash
npm install
npm run dev
```
L'application démarre sur `http://localhost:3000`.

## 2. Build de production (Build)

```bash
npm run build
npm run preview
```
Le dossier statique optimisé est généré dans `dist/`.

## 3. Installation en tant que PWA (Progressive Web App)

- Le fichier `/public/manifest.webmanifest` et le Service Worker `/public/sw.js` mettent en cache l'App Shell pour un fonctionnement **100% hors-ligne**.
- **Android / Chrome Desktop** : Ouvrez le menu **Paramètres & Crédits** (icône engrenage en haut à droite) et appuyez sur **"Installer TuniGrön sur l'écran d'accueil"** (ou utilisez l'icône d'installation de la barre d'adresse).
- **iOS Safari** : Appuyez sur le bouton **Partager** puis sur **"Sur l'écran d'accueil"**.

## 4. Empaquetage Mobile Natif avec Capacitor

Le fichier `capacitor.config.ts` est préconfiguré à la racine du projet (`appId: "tn.vagateam.tunigron"`, `webDir: "dist"`).

```bash
# 1. Installer les paquets Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios

# 2. Compiler l'application web
npm run build

# 3. Ajouter les plateformes Android / iOS
npx cap add android
npx cap add ios

# 4. Synchroniser le build dans le projet natif
npx cap sync

# 5. Ouvrir dans Android Studio ou Xcode
npx cap open android
```

---

## 5. Exécution sur Expo Go (SDK 58)

Le projet est préconfiguré pour **Expo Go SDK 58** via `app.json` (`"sdkVersion": "58.0.0"`), `expo-entry.js`, `ExpoGoApp.js`, `src/dom/TuniGronDom.tsx` (`'use dom'`) et le générateur de bundle autonome hors-ligne `scripts/build-expo-bundle.mjs`.

```bash
# 1. Installer les dépendances Expo Go (dans votre environnement mobile local)
npm install expo react-native react-native-webview

# 2. Générer le bundle autonome 100% hors-ligne et lancer Expo Go (QR Code)
npm run expo:start

# Ou en mode Tunnel si votre téléphone n'est pas sur le même Wi-Fi :
npm run expo:tunnel
```

Scannez ensuite le QR Code depuis l'application **Expo Go (SDK 58)** sur Android ou iOS.

---

## Crédits & Données
- **Équipe** : Vaga Team — ISET Béja & ISLAIB Béja (Green Hackathon)
- **Carte** : Map data © OpenStreetMap contributors (ODbL)
- **Transparence** : Les classements d'équipes, commandes régionales et statistiques municipales sont des simulations locales de démonstration persistées sous la clé `localStorage["tunigron.v2"]`.
