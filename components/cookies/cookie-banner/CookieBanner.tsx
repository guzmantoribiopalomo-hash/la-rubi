"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";

import {
  useCookieConsent,
} from "@/components/cookies/cookie-provider/CookieProvider";

import styles from "./CookieBanner.module.scss";

/* ========================================
   COOKIE BANNER
======================================== */

export default function CookieBanner() {
  const {
    isBannerOpen,
    acceptAll,
    rejectAll,
    openSettings,
  } = useCookieConsent();

  if (!isBannerOpen) {
    return null;
  }

  return (
    <aside
      className={styles.banner}
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-description"
    >
      <div className={styles.container}>

        {/* CONTENT */}

        <div className={styles.content}>

          <div
            className={styles.iconWrapper}
            aria-hidden="true"
          >
            <Cookie strokeWidth={1.6} />
          </div>

          <div className={styles.information}>
            <h2
              id="cookie-banner-title"
              className={styles.title}
            >
              Tu privacidad nos importa
            </h2>

            <p
              id="cookie-banner-description"
              className={styles.description}
            >
              Utilizamos tecnologías necesarias para el
              funcionamiento de nuestra web y, con tu
              autorización, servicios externos como Google
              Maps. Puedes aceptar, rechazar o configurar
              tus preferencias.
            </p>

            <Link
              href="/politica-de-cookies"
              className={styles.policyLink}
            >
              Política de cookies
            </Link>
          </div>

        </div>

        {/* ACTIONS */}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.button}
            onClick={openSettings}
          >
            Configurar
          </button>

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
        </div>

      </div>
    </aside>
  );
}