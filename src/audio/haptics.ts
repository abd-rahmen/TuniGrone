export type HapticStyle =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'success'
  | 'warning'
  | 'error';

export enum ImpactFeedbackStyle {
  Light = 'light',
  Medium = 'medium',
  Heavy = 'heavy',
}

export enum NotificationFeedbackType {
  Success = 'success',
  Warning = 'warning',
  Error = 'error',
}

/**
 * Unified Haptic Feedback Engine for TuniGrön:
 * 1. Dispatches to native `expo-haptics` in Expo Go / Android APK (`ExpoGoApp.js` via `ReactNativeWebView.postMessage`)
 * 2. Uses `navigator.vibrate()` tactile patterns on mobile browsers / PWAs
 */
class HapticsEngine {
  private enabled: boolean = true;
  private lastTapTs: number = 0;

  constructor() {
    try {
      const saved = localStorage.getItem('tunigron.haptics');
      if (saved === 'false') {
        this.enabled = false;
      }
    } catch {
      // ignore storage errors
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    try {
      localStorage.setItem('tunigron.haptics', String(val));
    } catch {
      // ignore
    }
    if (val) {
      this.tap();
    }
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  public impactAsync(style: ImpactFeedbackStyle): void {
    this.trigger(style);
  }

  public notificationAsync(type: NotificationFeedbackType): void {
    this.trigger(type);
  }

  public trigger(style: HapticStyle): void {
    if (!this.enabled) return;

    // 1. If running inside Expo Go / React Native WebView host, dispatch to native expo-haptics bridge in ExpoGoApp.js
    try {
      const rnWebView = (
        window as unknown as {
          ReactNativeWebView?: { postMessage: (msg: string) => void };
        }
      ).ReactNativeWebView;
      if (rnWebView && typeof rnWebView.postMessage === 'function') {
        rnWebView.postMessage(
          JSON.stringify({ type: 'TUNIGRON_HAPTIC', style })
        );
        return;
      }
    } catch {
      // continue to web fallback
    }

    // 2. Web Vibration API for mobile Android browsers / PWAs
    try {
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.vibrate === 'function'
      ) {
        if (style === 'light') {
          navigator.vibrate(10);
        } else if (style === 'medium') {
          navigator.vibrate(20);
        } else if (style === 'heavy') {
          navigator.vibrate([24, 25, 32]);
        } else if (style === 'success') {
          navigator.vibrate([18, 35, 28, 35, 45]);
        } else if (style === 'warning') {
          navigator.vibrate([22, 40, 22]);
        } else if (style === 'error') {
          navigator.vibrate([50, 45, 70]);
        }
      }
    } catch {
      // ignore
    }
  }

  /** Crisp light haptic tap on any UI button press (debounced to avoid double firing) */
  public tap(): void {
    const now = performance.now();
    if (now - this.lastTapTs < 45) return;
    this.lastTapTs = now;
    this.impactAsync(ImpactFeedbackStyle.Light);
  }

  /** Tactile recycling impact when sorting an item or crafting a recipe */
  public recycle(comboStreak: number = 1): void {
    this.lastTapTs = performance.now();
    if (comboStreak >= 3) {
      this.impactAsync(ImpactFeedbackStyle.Heavy);
    } else {
      this.impactAsync(ImpactFeedbackStyle.Medium);
    }
  }

  /** Coin / Booster activation feedback */
  public coin(): void {
    this.lastTapTs = performance.now();
    this.notificationAsync(NotificationFeedbackType.Warning);
  }

  /** Celebratory burst on mission victory, order delivery, tier-up, or badge claim */
  public celebrate(): void {
    this.lastTapTs = performance.now();
    this.notificationAsync(NotificationFeedbackType.Success);
  }

  /** Error buzz on wrong bin contamination or missed item */
  public error(): void {
    this.lastTapTs = performance.now();
    this.notificationAsync(NotificationFeedbackType.Error);
  }
}

export const haptics = new HapticsEngine();
