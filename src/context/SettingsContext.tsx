import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { GALLERY_IMAGES, currentGuide } from '../data/images';
import { VIDEO_WALLPAPERS } from '../data/videoWallpapers';

type WallpaperType = 'sea' | 'none' | 'fluid' | 'hyperspace' | 'network' | 'waves' | 'grid' | 'matrix' | 'rain' | 'circuit' | 'aurora' | 'particles' | 'constellation' | 'orbs' | 'ripple' | 'polyrhythm' | 'dna' | 'polymetric' | 'static-image' | 'video';

/*
 * The nine panel themes. Kept as a runtime list as well as a type so the load
 * guard can whitelist a saved value against it.
 */
const APP_THEMES = [
  'clinical',
  'midnight',
  'sand',
  'contrast',
  'ocean',
  'forest',
  'graphite',
  'blush',
  'ice',
] as const;
type AppTheme = (typeof APP_THEMES)[number];

const WALLPAPER_TYPES: WallpaperType[] = ['sea', 'none', 'fluid', 'hyperspace', 'network', 'waves', 'grid', 'matrix', 'rain', 'circuit', 'aurora', 'particles', 'constellation', 'orbs', 'ripple', 'polyrhythm', 'dna', 'polymetric', 'static-image', 'video'];
const WALLPAPER_QUALITIES = ['low', 'balanced', 'ultra'] as const;
const UI_INTENSITIES = ['high', 'medium', 'minimal'] as const;
const THEME_MODES = ['system', 'light', 'dark'] as const;
const CARD_STYLES = ['glass', 'solid', 'minimal'] as const;

/*
 * Every setting below is read somewhere. About twenty keys that were wired to
 * nothing — an AI assistant persona and voice sliders, notification toggles, a
 * dashboard layout, haptics, "experimental features" and the like — were
 * removed in CT6-0010: they only widened the stored JSON and the surface a
 * stale value could break. A saved file that still carries one is harmless; the
 * load guard simply ignores any key not listed here.
 */
interface Settings {
  // Theme & Wallpaper
  activeWallpaper: WallpaperType;
  staticWallpaper?: string;
  videoWallpaper?: string;
  wallpaperColor: string;
  wallpaperSpeed: number;
  wallpaperBrightness: number;
  wallpaperQuality: 'low' | 'balanced' | 'ultra';

  // Visual & UI
  uiIntensity: 'high' | 'medium' | 'minimal';
  themeMode: 'system' | 'light' | 'dark';
  animationsEnabled: boolean;
  cardStyle: 'glass' | 'solid' | 'minimal';

  // Accessibility & UX
  fontSizeMultiplier: number;
  highContrastMode: boolean;
  reduceMotion: boolean;
  /** The listen chip: rest on a passage, press, hear it. Browser voice, free. */
  readAloudEnabled: boolean;
  readAloudRate: number;
  /** Colour of the aura around the passage under the cursor or finger. */
  readingAuraColor: string;
  /** Quiet seconds before the idle screen appears. */
  screensaverDelaySeconds: number;
  /**
   * Roomier text: more line-height and a little letter/word spacing, applied
   * to the content only (html[data-roomy], scoped to #main-content in the
   * stylesheet). Additive — nothing changes for anyone who leaves it off.
   */
  roomyText: boolean;

  // App Behavior
  colorAccent: string;
  /**
   * "Clean View": swaps the round floating settings button for a small
   * 'Settings' tab in the same corner, so less sits over the page. The tab is
   * the way back (SettingsPanel renders it while this is on), because a clean
   * view that cannot be undone is a trap rather than a feature. The microphone
   * and assistant this once also hid no longer exist.
   */
  hideOverlays: boolean;
  /** Look of the header, sidebar and the ground behind them. */
  appTheme: AppTheme;
}

interface SettingsContextType {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  resetSettings: () => void;
}

const defaultSettings: Settings = {
  // Light through the sea, with the logo's line unwound across it. Every
  // earlier background, the emblem films included, is still in Settings.
  activeWallpaper: 'sea',
  videoWallpaper: 'emblem-close',
  wallpaperColor: '#14b8a6', // Teal
  wallpaperSpeed: 1,
  wallpaperBrightness: 1,
  wallpaperQuality: 'balanced',
  uiIntensity: 'high',
  themeMode: 'system',
  animationsEnabled: true,
  cardStyle: 'glass',
  fontSizeMultiplier: 1,
  highContrastMode: false,
  reduceMotion: false,
  readAloudEnabled: true,
  readAloudRate: 1,
  readingAuraColor: '#f5b301',
  screensaverDelaySeconds: 60,
  roomyText: false,
  colorAccent: '#14b8a6',
  hideOverlays: false,
  appTheme: 'clinical',
};

/*
 * The shape of the saved JSON can change between releases; this marks which
 * version wrote it. A future change that must migrate an old value can branch
 * on it. Stored as __v alongside the changed keys; the load guard ignores any
 * key it does not know, so an old file simply drops what no longer exists.
 */
const SETTINGS_VERSION = 1;

/** Ranges that a number setting is clamped into on load. */
const NUMBER_RANGES: Partial<Record<keyof Settings, [number, number]>> = {
  fontSizeMultiplier: [0.8, 1.5],
  readAloudRate: [0.7, 1.4],
  wallpaperSpeed: [0, 3],
  wallpaperBrightness: [0.2, 2],
  screensaverDelaySeconds: [5, 36000],
};

/** A #rrggbb / #rgb colour, loosely — enough to reject NaN and markup. */
const isColour = (v: unknown): v is string =>
  typeof v === 'string' && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v.trim());

/*
 * SANITISE WHAT WAS SAVED BEFORE IT REACHES THE PAGE.
 *
 * The stored JSON is hand-editable and survives across releases, so it cannot
 * be trusted: a non-number fontSizeMultiplier would set the root font-size to
 * "NaN%", an unknown appTheme would select no theme, a staticWallpaper whose
 * picture has since been removed would draw nothing. This returns only the
 * keys that are present AND valid; everything else falls back to the default
 * when merged. Booleans must be booleans, numbers are finite and clamped,
 * enums are whitelisted, colours are checked, and a wallpaper id must still
 * exist in its catalogue.
 */
function sanitiseSettings(raw: unknown): Partial<Settings> {
  if (!raw || typeof raw !== 'object') return {};
  const input = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};

  for (const key of Object.keys(defaultSettings) as (keyof Settings)[]) {
    if (!(key in input)) continue;
    const val = input[key];

    // Handled specially below.
    if (key === 'videoWallpaper' || key === 'staticWallpaper') continue;

    // Enums first, then by the type of the default value.
    if (key === 'appTheme') {
      if (APP_THEMES.includes(val as AppTheme)) out[key] = val;
      continue;
    }
    if (key === 'activeWallpaper') {
      if (WALLPAPER_TYPES.includes(val as WallpaperType)) out[key] = val;
      continue;
    }
    if (key === 'wallpaperQuality') {
      if (WALLPAPER_QUALITIES.includes(val as Settings['wallpaperQuality'])) out[key] = val;
      continue;
    }
    if (key === 'uiIntensity') {
      if (UI_INTENSITIES.includes(val as Settings['uiIntensity'])) out[key] = val;
      continue;
    }
    if (key === 'themeMode') {
      if (THEME_MODES.includes(val as Settings['themeMode'])) out[key] = val;
      continue;
    }
    if (key === 'cardStyle') {
      if (CARD_STYLES.includes(val as Settings['cardStyle'])) out[key] = val;
      continue;
    }
    if (key === 'wallpaperColor' || key === 'readingAuraColor' || key === 'colorAccent') {
      if (isColour(val)) out[key] = val;
      continue;
    }

    const def = defaultSettings[key];
    if (typeof def === 'boolean') {
      if (typeof val === 'boolean') out[key] = val;
    } else if (typeof def === 'number') {
      if (typeof val === 'number' && Number.isFinite(val)) {
        const range = NUMBER_RANGES[key];
        out[key] = range ? Math.min(range[1], Math.max(range[0], val)) : val;
      }
    } else if (typeof def === 'string') {
      if (typeof val === 'string') out[key] = val;
    }
  }

  // The two wallpaper ids: keep only if the picture still exists.
  if (typeof input.staticWallpaper === 'string' && GALLERY_IMAGES.includes(currentGuide(input.staticWallpaper))) {
    out.staticWallpaper = currentGuide(input.staticWallpaper);
  }
  if (typeof input.videoWallpaper === 'string' && VIDEO_WALLPAPERS.some((c) => c.id === input.videoWallpaper)) {
    out.videoWallpaper = input.videoWallpaper;
  }

  return out as Partial<Settings>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem('ct6-settings');
      // Validate before merging: a stale or hand-edited value can no longer
      // reach CSS or the wallpaper (see sanitiseSettings).
      return saved ? { ...defaultSettings, ...sanitiseSettings(JSON.parse(saved)) } : defaultSettings;
    } catch (e) {
      // Storage blocked (a browser set to refuse site data throws on the mere
      // touch of localStorage) or unreadable: start from the defaults.
      console.warn("Saved settings could not be read; using the defaults", e);
      return defaultSettings;
    }
  });

  useEffect(() => {
     /*
      * SAVING MUST NEVER TAKE THE SITE DOWN. In a browser that blocks site
      * data, touching localStorage throws a SecurityError; unguarded, it threw
      * inside this effect and the error screen replaced every page for those
      * visitors. Now the settings simply last for this visit.
      *
      * Only what the visitor has actually changed is stored, and nothing at
      * all until they change something - a first-time visitor who never opens
      * Settings leaves no 'ct6-settings' entry on their device. Reading merges
      * over the defaults, so a partial entry reads back exactly the same.
      */
     try {
       const changed = Object.fromEntries(
         Object.entries(settings).filter(
           ([key, value]) => value !== (defaultSettings as unknown as Record<string, unknown>)[key]
         )
       );
       if (Object.keys(changed).length > 0) {
         localStorage.setItem('ct6-settings', JSON.stringify({ ...changed, __v: SETTINGS_VERSION }));
       } else {
         localStorage.removeItem('ct6-settings');
       }
     } catch {
       /* Storage blocked or full: settings last for this visit only. */
     }

     // Apply some global styles based on settings if needed
     if (settings.highContrastMode) {
         document.documentElement.classList.add('high-contrast');
     } else {
         document.documentElement.classList.remove('high-contrast');
     }
     
     // The panel theme drives CSS variables from a single attribute on <html>,
     // so every surface changes together rather than each component deciding.
     document.documentElement.setAttribute('data-app-theme', settings.appTheme);

     /*
      * "Card glow" and "Grid pattern" in Settings > Look. Both are
      * decoration only - the glow round the glass cards and the fine grid
      * behind some panels - so no colour under any text changes and the
      * measured contrast cannot move. The rules that read these attributes
      * sit with the controls in SettingsPanel.
      */
     document.documentElement.dataset.cardStyle = settings.cardStyle;
     document.documentElement.dataset.uiIntensity = settings.uiIntensity;

     // Set body background to wallpaper color to avoid white flashes and support transparent themes
     document.body.style.backgroundColor = settings.activeWallpaper === 'none' ? '#f8fafc' : 'var(--app-bg)';
     document.documentElement.style.setProperty('--color-accent-dynamic', settings.colorAccent);

     /*
      * The two accessibility settings that do real work. Text size scales the
      * root em so every rem-sized thing follows; reduced motion sets a class
      * the stylesheet uses to stop animation for people who need stillness.
      * Both existed as switches before, wired to storage and nothing else.
      */
     document.documentElement.style.fontSize = `${Math.round((settings.fontSizeMultiplier || 1) * 100)}%`;
     document.documentElement.classList.toggle('reduce-motion', !!settings.reduceMotion);
     // Either switch: usePageChange reads this and swaps pages with no movement.
     document.documentElement.classList.toggle('still-pages', !settings.animationsEnabled || !!settings.reduceMotion);

     /* Roomier text: the stylesheet opens up #main-content when this is set. */
     document.documentElement.toggleAttribute('data-roomy', !!settings.roomyText);

     /* The reading aura takes its colour from here, so the stylesheet needs to
      * know only the name of the variable, never which colour anyone chose. */
     document.documentElement.style.setProperty('--reading-aura', settings.readingAuraColor || '#f5b301');
  }, [settings]);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
     setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
      setSettings(defaultSettings);
  };

  /*
   * The page and card animations are motion's JavaScript, which a CSS class
   * cannot stop. Either switch - "Page movement and film" off, or "Reduce
   * movement" on - tells every motion component beneath to drop its sliding
   * and scaling; otherwise the visitor's own device setting decides.
   */
  const stillPages = !settings.animationsEnabled || settings.reduceMotion;

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      <MotionConfig reducedMotion={stillPages ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
