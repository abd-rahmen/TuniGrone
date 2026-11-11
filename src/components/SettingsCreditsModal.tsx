import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { useGame } from '../store/gameStore';
import { STRINGS } from '../i18n/strings';
import { sound } from '../audio/sound';
import { CheckBadgeIcon, StarIcon, TrophyTabIcon } from '../art/icons';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface SettingsCreditsModalProps {
  open: boolean;
  onClose: () => void;
}

const PUBLIC_SHARED_APP_URL =
  'https://ais-pre-worma22cl7i5rjgkjqxltc-541219317550.europe-west2.run.app';

export const SettingsCreditsModal: React.FC<SettingsCreditsModalProps> = ({
  open,
  onClose,
}) => {
  const { state, dispatch } = useGame();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  // Phone QR & Expo Go QR state
  const [qrMode, setQrMode] = useState<'mobile_web' | 'expo_go'>('mobile_web');
  const [expoUrl, setExpoUrl] = useState('exp://192.168.1.10:8081');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const liveMobileUrl =
    typeof window !== 'undefined' &&
    window.location.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1') &&
    !window.location.origin.includes('tunigron.local')
      ? window.location.origin
      : PUBLIC_SHARED_APP_URL;

  const activeQrTarget =
    qrMode === 'mobile_web'
      ? liveMobileUrl
      : expoUrl.trim() || 'exp://192.168.1.10:8081';

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(activeQrTarget, {
      width: 360,
      margin: 2,
      color: {
        dark: '#042f2e',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeQrTarget]);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(standalone);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (!open) return null;

  const t = STRINGS[state.lang].settings;

  const handleSeedDemo = () => {
    dispatch({ type: 'SEED_DEMO_MODE' });
    onClose();
  };

  const handleReset = () => {
    if (!confirmingReset) {
      sound.playTap();
      setConfirmingReset(true);
      return;
    }
    sound.playError();
    dispatch({ type: 'RESET_NEW_GAME' });
    setConfirmingReset(false);
    onClose();
  };

  const handleInstallPwa = async () => {
    sound.playTap();
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    }
  };

  const handleCopyUrl = (textToCopy: string) => {
    sound.playTap();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy).catch(() => {});
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3">
      <div className="w-full max-w-[395px] max-h-[88dvh] flex flex-col rounded-3xl bg-amber-50 border-4 border-b-8 border-amber-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-emerald-600 to-green-700 border-b-4 border-emerald-900">
          <h2 className="text-base font-black text-white">{t.title}</h2>
          <button
            type="button"
            onClick={() => {
              sound.playTap();
              setConfirmingReset(false);
              onClose();
            }}
            aria-label="Close"
            className="btn-game min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-emerald-900/60 text-white font-black text-sm"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 overflow-y-auto space-y-3.5 text-slate-900">
          {/* LIVE PHONE QR CODE & EXPO GO SDK 58 SCANNER SECTION */}
          <div className="rounded-2xl bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 border-2 border-b-4 border-emerald-500 p-3.5 text-white shadow-lg">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-lime-400 text-emerald-950 flex items-center justify-center font-black text-xs shadow">
                  QR
                </div>
                <div>
                  <h3 className="text-sm font-black text-white leading-tight">
                    {state.lang === 'fr'
                      ? 'Jouer sur Téléphone (Vertical 9:16)'
                      : 'اللعب على الهاتف (عمودي 9:16)'}
                  </h3>
                  <p className="text-[11px] font-bold text-lime-300">
                    {state.lang === 'fr'
                      ? 'Scanne avec ta caméra ou Expo Go SDK 58'
                      : 'إمسح رمز QR بالكاميرا أو تطبيق Expo Go'}
                  </p>
                </div>
              </div>
            </div>

            {/* Mode Switcher: Direct Phone Camera vs Expo Go App */}
            <div className="grid grid-cols-2 gap-1.5 mb-3 bg-emerald-950/90 p-1 rounded-xl border border-emerald-700">
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setQrMode('mobile_web');
                }}
                className={`btn-game min-h-[36px] rounded-lg font-black text-xs px-2 transition-all ${
                  qrMode === 'mobile_web'
                    ? 'bg-gradient-to-b from-lime-400 to-emerald-500 text-emerald-950 shadow'
                    : 'text-emerald-200'
                }`}
              >
                {state.lang === 'fr'
                  ? '1. Caméra Téléphone'
                  : '1. كاميرا الهاتف'}
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  setQrMode('expo_go');
                }}
                className={`btn-game min-h-[36px] rounded-lg font-black text-xs px-2 transition-all ${
                  qrMode === 'expo_go'
                    ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 shadow'
                    : 'text-emerald-200'
                }`}
              >
                {state.lang === 'fr'
                  ? '2. Expo Go (SDK 58)'
                  : '2. تطبيق Expo Go'}
              </button>
            </div>

            {/* Scannable QR Code Frame */}
            <div className="flex flex-col items-center bg-white rounded-2xl p-3 border-2 border-lime-400 text-slate-900 shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="TuniGrön Phone QR Code"
                  className="w-44 h-44 rounded-xl object-contain"
                />
              ) : (
                <div className="w-44 h-44 flex items-center justify-center text-xs font-bold text-slate-500">
                  QR...
                </div>
              )}
              <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-950 font-black text-[10px] uppercase tracking-wider">
                {qrMode === 'mobile_web'
                  ? state.lang === 'fr'
                    ? 'Scan Direct · Plein Écran Vertical'
                    : 'مسح مباشر · شاشة عمودية كاملة'
                  : 'Expo Go SDK 58 · Portrait Lock'}
              </span>
            </div>

            {qrMode === 'mobile_web' ? (
              <div className="mt-2.5 space-y-2">
                <p className="text-[11px] font-semibold text-emerald-100 leading-snug text-center">
                  {state.lang === 'fr'
                    ? 'Ouvre l’appareil photo de ton téléphone (iOS ou Android) et vise ce QR Code pour lancer TuniGrön verticalement sans installation complexe.'
                    : 'إفتح كاميرا هاتفك ووجّهها نحو الرمز لفتح اللعبة عموديا فورا.'}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyUrl(liveMobileUrl)}
                  className="btn-game w-full min-h-[38px] rounded-xl bg-emerald-800 border-b-3 border-emerald-950 text-lime-200 font-black text-xs flex items-center justify-center gap-1.5"
                >
                  <span>
                    {copiedUrl
                      ? state.lang === 'fr'
                        ? 'Lien mobile copié !'
                        : 'تم نسخ الرابط !'
                      : state.lang === 'fr'
                      ? 'Copier le lien direct Téléphone'
                      : 'نسخ رابط الهاتف المباشر'}
                  </span>
                </button>
              </div>
            ) : (
              <div className="mt-2.5 space-y-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-amber-300 mb-1">
                    {state.lang === 'fr'
                      ? 'URL Expo Go (exp:// ton IP locale ou tunnel) :'
                      : 'رابط Expo Go المحلي أو النفق :'}
                  </label>
                  <input
                    type="text"
                    value={expoUrl}
                    onChange={(e) => setExpoUrl(e.target.value)}
                    placeholder="exp://192.168.1.10:8081"
                    className="w-full min-h-[36px] px-2.5 py-1 rounded-xl bg-emerald-950 border border-emerald-500 text-white font-mono text-xs focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                </div>
                <div className="rounded-xl bg-slate-950/80 border border-emerald-700/80 p-2 text-[11px] text-emerald-200 space-y-1">
                  <div className="font-black text-amber-300">
                    {state.lang === 'fr'
                      ? 'Lancer le serveur Expo Go sur PC :'
                      : 'تشغيل خادم Expo Go على الحاسوب :'}
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-black/50 px-2 py-1 rounded-lg font-mono text-[11px] text-lime-300">
                    <span className="truncate">npm run expo:tunnel</span>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl('npm run expo:tunnel')}
                      className="px-2 py-0.5 rounded bg-emerald-700 text-white font-sans font-black text-[10px] shrink-0"
                    >
                      {copiedUrl ? 'OK' : 'Copier'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* REAL ECOLOGICAL IMPACT SUMMARY CARD */}
          <div className="rounded-2xl bg-gradient-to-b from-emerald-900 to-teal-950 border-2 border-b-4 border-emerald-500 p-3.5 text-white shadow">
            <h3 className="text-xs font-black text-lime-300 uppercase tracking-wide mb-2">
              {state.lang === 'fr'
                ? 'Impact Écologique Réel Estimé (Tunisie)'
                : 'الأثر البيئي الحقيقي المقدّر (تونس)'}
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-emerald-950/90 border border-emerald-700 p-2">
                <div className="text-sm font-black text-lime-300 tabular-nums">
                  {((state.totalSortedCount || 0) * 0.18).toFixed(1).replace('.', ',')} kg
                </div>
                <div className="text-[10px] font-bold text-emerald-200 leading-tight mt-0.5">
                  {state.lang === 'fr' ? 'CO₂ évité' : 'CO₂ مجنّب'}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-950/90 border border-emerald-700 p-2">
                <div className="text-sm font-black text-sky-300 tabular-nums">
                  {Math.round((state.totalSortedCount || 0) * 4.5)} L
                </div>
                <div className="text-[10px] font-bold text-emerald-200 leading-tight mt-0.5">
                  {state.lang === 'fr' ? 'Eau protégée' : 'مياه محمية'}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-950/90 border border-emerald-700 p-2">
                <div className="text-sm font-black text-amber-300 tabular-nums">
                  {((state.totalSortedCount || 0) * 0.12).toFixed(1).replace('.', ',')} kg
                </div>
                <div className="text-[10px] font-bold text-emerald-200 leading-tight mt-0.5">
                  {state.lang === 'fr' ? 'Déchets sauvés' : 'نفايات مرسكلة'}
                </div>
              </div>
            </div>
          </div>

          {/* 3-PRESET JURY / PRESENTATION MODE SECTION */}
          <div className="rounded-2xl bg-gradient-to-b from-amber-100 to-amber-200/80 border-2 border-b-4 border-amber-500 p-3.5">
            <div className="flex items-center gap-2 mb-1">
              <StarIcon size={20} />
              <h3 className="text-sm font-black text-amber-950">
                {state.lang === 'fr'
                  ? 'Mode Présentation / Jury (3 Presets)'
                  : 'وضع العرض و لجنة التحكيم (3 مستويات)'}
              </h3>
            </div>
            <p className="text-xs font-semibold text-amber-900 mb-2.5 leading-relaxed">
              {state.lang === 'fr'
                ? 'Idéal pendant ta présentation : passe instantanément de Débutant (0%) à Milieu de partie (50%) ou Tunisie 100% Verte !'
                : 'مثالي أثناء العرض المباشر: انتقل فورا بين البداية (0%) أو وسط اللعبة (50%) أو تونس الخضراء 100% !'}
            </p>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sound.playTap();
                    dispatch({ type: 'RESET_NEW_GAME' });
                    onClose();
                  }}
                  className="btn-game min-h-[42px] rounded-xl bg-white border-2 border-b-4 border-amber-600 text-amber-950 font-black text-xs px-2 shadow"
                >
                  {state.lang === 'fr' ? '1. Débutant (0%)' : '1. مبتدئ (0%)'}
                </button>
                <button
                  type="button"
                  onClick={handleSeedDemo}
                  className="btn-game min-h-[42px] rounded-xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-4 border-amber-800 text-white font-black text-xs px-2 shadow"
                >
                  {state.lang === 'fr' ? '2. Avancé (50%)' : '2. متقدم (50%)'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'SEED_VICTORY_DEMO_MODE' });
                  onClose();
                }}
                className="btn-game w-full min-h-[44px] rounded-xl bg-gradient-to-b from-lime-400 to-emerald-600 border-b-4 border-emerald-950 text-white font-black text-xs shadow flex items-center justify-center gap-1.5"
              >
                <StarIcon size={16} />
                <span>
                  {state.lang === 'fr'
                    ? '3. Tunisie 100% Verte (Tout Débloqué + Projets 3D)'
                    : '3. تونس الخضراء 100% (كل شيء مفتوح + المشاريع)'}
                </span>
              </button>
            </div>
          </div>

          {/* 60-SECOND HACKATHON PITCH & BUSINESS MODEL (B2G / RSE / PHYGITAL) */}
          <div className="rounded-2xl bg-slate-900 border-2 border-b-4 border-amber-400 p-3.5 text-white space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <TrophyTabIcon size={18} />
                <h3 className="text-xs font-black text-amber-300 uppercase tracking-wide">
                  {state.lang === 'fr'
                    ? 'Pitch Jury 60s · Modèle Économique'
                    : 'ملخص العرض للجنة التحكيم · النموذج الاقتصادي'}
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[9px] uppercase">
                B2G + RSE
              </span>
            </div>
            <div className="space-y-1.5 text-[11px] leading-snug">
              <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-2">
                <span className="font-black text-lime-300">
                  {state.lang === 'fr'
                    ? '1. Pont Phygital Campus :'
                    : '1. الربط الميداني بالمعاهد :'}
                </span>{' '}
                <span className="text-slate-200 font-semibold">
                  {state.lang === 'fr'
                    ? 'Validation des dépôts réels via codes Bornes Intelligentes (onglet Défi → Houma) contre des bons partenaires réels.'
                    : 'تأكيد إيداع القوارير الحقيقية عبر رموز الحاويات الذكية مقابل قسائم حقيقية للطلبة.'}
                </span>
              </div>
              <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-2">
                <span className="font-black text-sky-300">
                  {state.lang === 'fr'
                    ? '2. SaaS B2G (Municipalités & ANGED) :'
                    : '2. منصة بيانات للبلديات و ANGED :'}
                </span>{' '}
                <span className="text-slate-200 font-semibold">
                  {state.lang === 'fr'
                    ? 'Cartographie des erreurs de tri par région + Export CSV décisionnel pour cibler les campagnes municipales.'
                    : 'تحليل أخطاء الفرز حسب الجهة مع تصدير تقارير CSV لتوجيه حملات التوعية البلدية.'}
                </span>
              </div>
              <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-2">
                <span className="font-black text-amber-300">
                  {state.lang === 'fr'
                    ? '3. Sponsoring RSE Industriel :'
                    : '3. الرعاية البيئية للمؤسسات (RSE) :'}
                </span>{' '}
                <span className="text-slate-200 font-semibold">
                  {state.lang === 'fr'
                    ? 'Les marques financent les récompenses étudiantes et les Grands Projets Nationaux (Bizerte, Kairouan, Tozeur).'
                    : 'تمويل المكافآت والمشاريع الوطنية الكبرى من طرف المؤسسات الاقتصادية التونسية.'}
                </span>
              </div>
            </div>
          </div>

          {/* PWA Install Section */}
          <div className="rounded-2xl bg-white border-2 border-b-4 border-emerald-300 p-3.5">
            <div className="flex items-center gap-2 mb-1">
              <CheckBadgeIcon size={20} />
              <h3 className="text-sm font-black text-emerald-950">
                {t.pwaTitle}
              </h3>
            </div>
            {isInstalled ? (
              <p className="text-xs font-bold text-emerald-700">{t.pwaInstalled}</p>
            ) : deferredPrompt ? (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="btn-game w-full min-h-[44px] mt-1 rounded-xl bg-gradient-to-b from-emerald-500 to-green-700 border-b-4 border-emerald-950 text-white font-black text-xs shadow"
              >
                {t.pwaInstallBtn}
              </button>
            ) : (
              <p className="text-xs font-semibold text-slate-700 leading-snug">
                {t.pwaInstalled} · {t.pwaIosHint}
              </p>
            )}
          </div>

          {/* Reset Section */}
          <div className="rounded-2xl bg-red-50 border-2 border-b-4 border-red-300 p-3.5">
            <h3 className="text-sm font-black text-red-950 mb-1">
              {t.resetTitle}
            </h3>
            <p className="text-xs font-semibold text-red-900 mb-2.5">
              {t.resetDesc}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className={`btn-game w-full min-h-[44px] rounded-xl border-b-4 font-black text-xs text-white shadow ${
                confirmingReset
                  ? 'bg-red-700 border-red-950 animate-shake'
                  : 'bg-red-500 border-red-800'
              }`}
            >
              {confirmingReset ? t.confirmReset : t.resetBtn}
            </button>
          </div>

          {/* Credits & Honesty */}
          <div className="rounded-2xl bg-emerald-950 text-emerald-50 border-2 border-emerald-700 p-3.5 space-y-1.5">
            <div className="flex items-center gap-2">
              <TrophyTabIcon size={20} />
              <h3 className="text-sm font-black text-lime-300">
                {t.creditsTitle}
              </h3>
            </div>
            <p className="text-xs font-extrabold text-white">{t.creditsTeam}</p>
            <p className="text-xs font-semibold text-emerald-200">
              {t.creditsMap}
            </p>
            <p className="text-[11px] text-emerald-300/90 leading-snug">
              {t.creditsHonesty}
            </p>
            <p className="text-[11px] font-mono text-lime-400 pt-1">
              {t.version}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
