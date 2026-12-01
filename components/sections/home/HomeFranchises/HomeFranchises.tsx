import Image from "next/image";
import Link from "next/link";

import {
  Store,
  GraduationCap,
  ChartNoAxesCombined,
  Handshake,
} from "lucide-react";

import styles from "./HomeFranchises.module.scss";

/* ========================================
   ADVANTAGES DATA
======================================== */

const advantages = [
  {
    id: 1,
    title: "Marca consolidada",
    description: "",
    icon: Store,
  },
  {
    id: 2,
    title: "Formación personalizada",
    description: "",
    icon: GraduationCap,
  },
  {
    id: 3,
    title: "Modelo de negocio",
    description: "",
    icon: ChartNoAxesCombined,
  },
  {
    id: 4,
    title: "Acompañamiento",
    description: "",
    icon: Handshake,
  },
];

/* ========================================
   HOME FRANCHISES
======================================== */

export default function HomeFranchises() {
  return (
    <section
      className={styles.franchises}
      aria-labelledby="home-franchises-title"
    >
      {/* BACKGROUND */}

      <div className={styles.background}>
        <Image
          src="/images/home/franchises/franchises-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.backgroundImage}
        />
      </div>

      <div className={styles.container}>

        {/* CONTENT */}

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            PUNTO RUBÍ
          </span>

          <h2
            id="home-franchises-title"
            className={styles.title}
          >
            Forma parte de
            <br />
            nuestra historia
          </h2>

          <p className={styles.description}>
            Un negocio con sabor a tradición,
            listo para crecer contigo.
          </p>

          <Link
            href="/punto-rubi"
            className={styles.button}
          >
            DESCUBRE NUESTROS PUNTOS RUBÍ
          </Link>
        </div>

        {/* ADVANTAGES */}

        <div className={styles.advantages}>
          {advantages.map((advantage) => {
            const Icon = advantage.icon;

            return (
              <div
                key={advantage.id}
                className={styles.advantage}
              >
                {/* ICON */}

                <span
                  className={styles.icon}
                  aria-hidden="true"
                >
                  <Icon strokeWidth={1.7} />
                </span>

                {/* TITLE */}

                <h3 className={styles.advantageTitle}>
                  {advantage.title}
                </h3>

                {/* DESCRIPTION */}

                <p className={styles.advantageDescription}>
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}