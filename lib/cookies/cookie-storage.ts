import {
  COOKIE_STORAGE_KEY,
  COOKIE_CONSENT_VERSION,
  COOKIE_CONSENT_DURATION,
  COOKIE_CATEGORIES,
} from "./cookie-config";

import type {
  CookieConsent,
  CookiePreferences,
} from "./cookie-types";

/* ========================================
   NORMALIZE PREFERENCES
======================================== */

export function normalizeCookiePreferences(
  preferences: CookiePreferences
): CookiePreferences {
  const isEnabled = (id: string) =>
    COOKIE_CATEGORIES.some(
      (category) =>
        category.id === id && category.enabled
    );

  return {
    necessary: true,

    external:
      isEnabled("external") &&
      preferences.external === true,

    analytics:
      isEnabled("analytics") &&
      preferences.analytics === true,

    marketing:
      isEnabled("marketing") &&
      preferences.marketing === true,
  };
}

/* ========================================
   VALIDATE CONSENT
======================================== */

function isValidConsent(
  value: unknown
): value is CookieConsent {
  if (!value || typeof value !== "object") {
    return false;
  }

  const consent = value as Partial<CookieConsent>;

  if (consent.version !== COOKIE_CONSENT_VERSION) {
    return false;
  }

  if (
    typeof consent.timestamp !== "number" ||
    !Number.isFinite(consent.timestamp)
  ) {
    return false;
  }

  const elapsed = Date.now() - consent.timestamp;

  if (
    elapsed < 0 ||
    elapsed >= COOKIE_CONSENT_DURATION
  ) {
    return false;
  }

  const preferences = consent.preferences;

  if (
    !preferences ||
    preferences.necessary !== true ||
    typeof preferences.external !== "boolean" ||
    typeof preferences.analytics !== "boolean" ||
    typeof preferences.marketing !== "boolean"
  ) {
    return false;
  }

  return true;
}

/* ========================================
   GET CONSENT
======================================== */

export function getCookieConsent():
  CookieConsent | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedConsent = window.localStorage.getItem(
      COOKIE_STORAGE_KEY
    );

    if (!storedConsent) {
      return null;
    }

    const consent: unknown = JSON.parse(storedConsent);

    if (!isValidConsent(consent)) {
      removeCookieConsent();

      return null;
    }

    return {
      ...consent,
      preferences: normalizeCookiePreferences(
        consent.preferences
      ),
    };
  } catch {
    return null;
  }
}

/* ========================================
   SAVE CONSENT
======================================== */

export function saveCookieConsent(
  preferences: CookiePreferences
): CookieConsent {
  const consent: CookieConsent = {
    version: COOKIE_CONSENT_VERSION,

    preferences:
      normalizeCookiePreferences(preferences),

    timestamp: Date.now(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify(consent)
      );
    } catch {
      // The preferences remain available
      // in the application state.
    }
  }

  return consent;
}

/* ========================================
   REMOVE CONSENT
======================================== */

export function removeCookieConsent(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(
      COOKIE_STORAGE_KEY
    );
  } catch {
    // Storage may be unavailable.
  }
}