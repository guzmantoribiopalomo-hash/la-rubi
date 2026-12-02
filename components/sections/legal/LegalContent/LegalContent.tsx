import type { ReactNode } from "react";

import styles from "./LegalContent.module.scss";

/* ========================================
   TYPES
======================================== */

interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalContentProps {
  title: string;
  introduction?: string;
  lastUpdated?: string;
  sections: LegalSection[];
}

/* ========================================
   LEGAL CONTENT
======================================== */

export default function LegalContent({
  title,
  introduction,
  lastUpdated,
  sections,
}: LegalContentProps) {
  return (
    <section
      className={styles.legal}
      aria-labelledby="legal-title"
    >
      <div className={styles.container}>

        {/* HEADER */}

        <header className={styles.header}>
          <span className={styles.eyebrow}>
            INFORMACIÓN LEGAL
          </span>

          <h1
            id="legal-title"
            className={styles.title}
          >
            {title}
          </h1>

          <span
            className={styles.decorativeLine}
            aria-hidden="true"
          />

          {lastUpdated && (
            <p className={styles.lastUpdated}>
              Última actualización: {lastUpdated}
            </p>
          )}

          {introduction && (
            <p className={styles.introduction}>
              {introduction}
            </p>
          )}
        </header>

        {/* CONTENT */}

        <div className={styles.content}>
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.section}
              aria-labelledby={`${section.id}-title`}
            >
              <h2
                id={`${section.id}-title`}
                className={styles.sectionTitle}
              >
                {index + 1}. {section.title}
              </h2>

              <div className={styles.sectionContent}>
                {section.content}
              </div>
            </section>
          ))}
        </div>

      </div>
    </section>
  );
}