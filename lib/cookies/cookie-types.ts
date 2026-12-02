/* ========================================
   COOKIE CATEGORIES
======================================== */

export type CookieCategory =
  | "necessary"
  | "external"
  | "analytics"
  | "marketing";

/* ========================================
   COOKIE PREFERENCES
======================================== */

export interface CookiePreferences {
  necessary: true;
  external: boolean;
  analytics: boolean;
  marketing: boolean;
}

/* ========================================
   COOKIE CONSENT
======================================== */

export interface CookieConsent {
  version: string;
  preferences: CookiePreferences;
  timestamp: number;
}

/* ========================================
   COOKIE CATEGORY CONFIG
======================================== */

export interface CookieCategoryConfig {
  id: CookieCategory;
  title: string;
  description: string;
  required: boolean;
  enabled: boolean;
}

/* ========================================
   COOKIE CONTEXT
======================================== */

export interface CookieContextValue {
  consent: CookieConsent | null;
  preferences: CookiePreferences;

  isReady: boolean;
  hasConsent: boolean;

  isBannerOpen: boolean;
  isSettingsOpen: boolean;

  acceptAll: () => void;
  rejectAll: () => void;

  savePreferences: (
    preferences: CookiePreferences
  ) => void;

  openSettings: () => void;
  closeSettings: () => void;

  hasPermission: (
    category: CookieCategory
  ) => boolean;
}