"use client";

import {
  useCookieConsent,
} from "@/components/cookies/cookie-provider/CookieProvider";

import styles from "./CookieSettingsButton.module.scss";

/* ========================================
   TYPES
======================================== */

interface CookieSettingsButtonProps {
  variant?: "link" | "button";
  className?: string;
  children?: React.ReactNode;
}

/* ========================================
   COOKIE SETTINGS BUTTON
======================================== */

export default function CookieSettingsButton({
  variant = "link",
  className,
  children = "Configurar cookies",
}: CookieSettingsButtonProps) {
  const {
    openSettings,
    isReady,
  } = useCookieConsent();

  const buttonClassName = [
    styles.base,
    styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={buttonClassName}
      onClick={openSettings}
      disabled={!isReady}
      aria-haspopup="dialog"
    >
      {children}
    </button>
  );
}