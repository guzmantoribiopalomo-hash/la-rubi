"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  COOKIE_CATEGORIES,
  COOKIE_STORAGE_KEY,
  DEFAULT_COOKIE_PREFERENCES,
} from "@/lib/cookies/cookie-config";

import {
  getCookieConsent,
  saveCookieConsent,
} from "@/lib/cookies/cookie-storage";

import type {
  CookieCategory,
  CookieConsent,
  CookieContextValue,
  CookiePreferences,
} from "@/lib/cookies/cookie-types";

/* ========================================
   TYPES
======================================== */

interface CookieProviderProps {
  children: ReactNode;
}

/* ========================================
   CONTEXT
======================================== */

const CookieContext =
  createContext<CookieContextValue | null>(null);

/* ========================================
   PROVIDER
======================================== */

export default function CookieProvider({
  children,
}: CookieProviderProps) {
  const [consent, setConsent] =
    useState<CookieConsent | null>(null);

  const [isReady, setIsReady] =
    useState(false);

  const [isSettingsOpen, setIsSettingsOpen] =
    useState(false);

  /* ========================================
     INITIALIZATION
  ======================================== */

  useEffect(() => {
    const initializeConsent = () => {
      setConsent(getCookieConsent());
      setIsReady(true);
    };

    initializeConsent();

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === COOKIE_STORAGE_KEY ||
        event.key === null
      ) {
        initializeConsent();
      }
    };

    window.addEventListener(
      "storage",
      handleStorage
    );

    window.addEventListener(
      "focus",
      initializeConsent
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );

      window.removeEventListener(
        "focus",
        initializeConsent
      );
    };
  }, []);

  /* ========================================
     DERIVED STATE
  ======================================== */

  const preferences =
    consent?.preferences ??
    DEFAULT_COOKIE_PREFERENCES;

  const hasConsent = consent !== null;

  const isBannerOpen =
    isReady &&
    !hasConsent &&
    !isSettingsOpen;

  /* ========================================
     SAVE PREFERENCES
  ======================================== */

  const savePreferences = (
    newPreferences: CookiePreferences
  ) => {
    const newConsent =
      saveCookieConsent(newPreferences);

    setConsent(newConsent);
    setIsSettingsOpen(false);
  };

  /* ========================================
     ACCEPT ALL
  ======================================== */

  const acceptAll = () => {
    const isEnabled = (id: CookieCategory) =>
      COOKIE_CATEGORIES.some(
        (category) =>
          category.id === id &&
          category.enabled
      );

    savePreferences({
      necessary: true,
      external: isEnabled("external"),
      analytics: isEnabled("analytics"),
      marketing: isEnabled("marketing"),
    });
  };

  /* ========================================
     REJECT ALL
  ======================================== */

  const rejectAll = () => {
    savePreferences({
      ...DEFAULT_COOKIE_PREFERENCES,
    });
  };

  /* ========================================
     SETTINGS
  ======================================== */

  const openSettings = () => {
    setIsSettingsOpen(true);
  };

  const closeSettings = () => {
    setIsSettingsOpen(false);
  };

  /* ========================================
     CHECK PERMISSION
  ======================================== */

  const hasPermission = (
    category: CookieCategory
  ): boolean => {
    if (category === "necessary") {
      return true;
    }

    if (!isReady || !hasConsent) {
      return false;
    }

    return preferences[category] === true;
  };

  /* ========================================
     CONTEXT VALUE
  ======================================== */

  const value: CookieContextValue = {
    consent,
    preferences,

    isReady,
    hasConsent,

    isBannerOpen,
    isSettingsOpen,

    acceptAll,
    rejectAll,
    savePreferences,

    openSettings,
    closeSettings,

    hasPermission,
  };

  return (
    <CookieContext.Provider value={value}>
      {children}
    </CookieContext.Provider>
  );
}

/* ========================================
   CUSTOM HOOK
======================================== */

export function useCookieConsent() {
  const context = useContext(CookieContext);

  if (!context) {
    throw new Error(
      "useCookieConsent must be used within CookieProvider"
    );
  }

  return context;
}