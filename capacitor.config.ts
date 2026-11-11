/**
 * Capacitor configuration placeholder for wrapping TuniGrön as a native Android/iOS app.
 * Usage:
 *   npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
 *   npx cap init "TuniGrön" "tn.vagateam.tunigron" --web-dir dist
 *   npm run build
 *   npx cap add android
 *   npx cap sync
 */
export interface CapacitorConfigPlaceholder {
  appId: string;
  appName: string;
  webDir: string;
  bundledWebRuntime?: boolean;
  server?: {
    androidScheme?: string;
  };
}

const config: CapacitorConfigPlaceholder = {
  appId: 'tn.vagateam.tunigron',
  appName: 'TuniGrön - Sauve la Décharge',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
};

export default config;
