"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

import {
  useCookieConsent,
} from "@/components/cookies/cookie-provider/CookieProvider";

import {
  COOKIE_CATEGORIES,
} from "@/lib/cookies/cookie-config";

import type {
  CookieCategory,
  CookiePreferences,
} from "@/lib/cookies/cookie-types";

import styles from "./CookieSettings.module.scss";

/* ========================================
   COOKIE SETTINGS
======================================== */

export default function CookieSettings() {
  const {
    isSettingsOpen,
    preferences,
    acceptAll,
    rejectAll,
    savePreferences,
    closeSettings,
  } = useCookieConsent();

  const dialogRef = useRef<HTMLDialogElement>(null);

  const [draftPreferences, setDraftPreferences] =
    useState<CookiePreferences>({
      ...preferences,
    });

  /* ========================================
     DIALOG MANAGEMENT
  ======================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isSettingsOpen) {
      setDraftPreferences({ ...preferences });

      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isSettingsOpen, preferences]);

  /* ========================================
     SCROLL MANAGEMENT
  ======================================== */

  useEffect(() => {
    if (!isSettingsOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isSettingsOpen]);

  /* ========================================
     ENABLED CATEGORIES
  ======================================== */

  const enabledCategories =
    COOKIE_CATEGORIES.filter(
      (category) => category.enabled
    );

  /* ========================================
     TOGGLE CATEGORY
  ======================================== */

  const toggleCategory = (
    category: CookieCategory
  ) => {
    if (category === "necessary") {
      return;
    }

    setDraftPreferences((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  /* ========================================
     SAVE SETTINGS
  ======================================== */

  const handleSavePreferences = () => {
    savePreferences(draftPreferences);
  };

  /* ========================================
     RENDER
  ======================================== */

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="cookie-settings-title"
      aria-describedby="cookie-settings-description"
      onCancel={(event) => {
        event.preventDefault();
        closeSettings();
      }}
    >
      <div className={styles.panel}>

        {/* HEADER */}

        <header className={styles.header}>
          <div
            className={styles.iconWrapper}
            aria-hidden="true"
          >
            <Cookie strokeWidth={1.6} />
          </div>

          <h2
            id="cookie-settings-title"
            className={styles.title}
          >
            Configuración de cookies
          </h2>

          <button
            type="button"
            className={styles.closeButton}
            aria-label="Cerrar configuración de cookies"
            onClick={closeSettings}
          >
            <X size={24} strokeWidth={1.8} />
          </button>
        </header>

        {/* INTRODUCTION */}

        <p
          id="cookie-settings-description"
          className={styles.description}
        >
          Selecciona las categorías que deseas
          autorizar. Puedes modificar tus preferencias
          o retirar tu consentimiento en cualquier
          momento.
        </p>

        {/* CATEGORIES */}

        <div className={styles.categories}>
          {enabledCategories.map((category) => (
            <div
              key={category.id}
              className={styles.category}
            >
              <div className={styles.categoryContent}>
                <h3
                  id={`cookie-category-${category.id}`}
                  className={styles.categoryTitle}
                >
                  {category.title}
                </h3>

                <p
                  id={`cookie-description-${category.id}`}
                  className={styles.categoryDescription}
                >
                  {category.description}
                </p>
              </div>

              {category.required ? (
                <span className={styles.required}>
                  Siempre activas
                </span>
              ) : (
                <button
                  type="button"
                  role="switch"
                  aria-checked={
                    draftPreferences[category.id]
                  }
                  aria-labelledby={
                    `cookie-category-${category.id}`
                  }
                  aria-describedby={
                    `cookie-description-${category.id}`
                  }
                  className={[
                    styles.switch,
                    draftPreferences[category.id]
                      ? styles.switchActive
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() =>
                    toggleCategory(category.id)
                  }
                >
                  <span
                    className={styles.switchThumb}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* POLICY LINK */}

        <Link
          href="/politica-de-cookies"
          className={styles.policyLink}
          onClick={closeSettings}
        >
          Política de cookies
        </Link>

        {/* ACTIONS */}

        <footer className={styles.actions}>
          <button
            type="button"
            className={styles.button}
            onClick={rejectAll}
          >
            Rechazar todas
          </button>

          <button
            type="button"
            className={styles.button}
            onClick={acceptAll}
          >
            Aceptar todas
          </button>

          <button
            type="button"
            className={[
              styles.button,
              styles.saveButton,
            ].join(" ")}
            onClick={handleSavePreferences}
          >
            Guardar preferencias
          </button>
        </footer>

      </div>
    </dialog>
  );
}