import type {
  CookieCategoryConfig,
  CookiePreferences,
} from "./cookie-types";

/* ========================================
   COOKIE STORAGE CONFIG
======================================== */

export const COOKIE_STORAGE_KEY =
  "la-rubi-cookie-consent";

export const COOKIE_CONSENT_VERSION = "1.0.0";

export const COOKIE_CONSENT_DURATION =
  365 * 24 * 60 * 60 * 1000;

/* ========================================
   DEFAULT PREFERENCES
======================================== */

export const DEFAULT_COOKIE_PREFERENCES:
  CookiePreferences = {
    necessary: true,
    external: false,
    analytics: false,
    marketing: false,
  };

/* ========================================
   COOKIE CATEGORIES
======================================== */

export const COOKIE_CATEGORIES:
  CookieCategoryConfig[] = [
    {
      id: "necessary",
      title: "Cookies necesarias",
      description:
        "Permiten el funcionamiento básico del sitio web y recordar tus preferencias de privacidad.",
      required: true,
      enabled: true,
    },
    {
      id: "external",
      title: "Contenido externo",
      description:
        "Permiten mostrar contenidos de terceros, como los mapas interactivos de Google Maps.",
      required: false,
      enabled: true,
    },
    {
      id: "analytics",
      title: "Cookies analíticas",
      description:
        "Nos permiten conocer cómo se utiliza nuestro sitio web y mejorar la experiencia de navegación.",
      required: false,
      enabled: false,
    },
    {
      id: "marketing",
      title: "Cookies publicitarias",
      description:
        "Permiten personalizar la publicidad y medir la eficacia de las campañas comerciales.",
      required: false,
      enabled: false,
    },
  ];