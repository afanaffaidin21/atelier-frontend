"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import styles from "./Manifesto.module.css";

const STATS = [
  { value: "2015", label: "Berdiri di Jakarta" },
  { value: "60+", label: "Proyek Selesai" },
  { value: "02", label: "Studio — JKT & Bali" },
];

export default function Manifesto() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.classList.add(styles.visible);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.visible);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Section>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.headerRow}>
            <p className={styles.sheetLabel}>N° 02 — Manifesto</p>
            <p className={styles.sinceLabel}>Sejak 2015</p>
          </div>

          <h2 className={styles.headline}>
            <span className={styles.headlineLine}>
              Setiap ruang punya cerita —
            </span>
            <span className={styles.headlineLine}>kami mendengarnya dulu,</span>
            <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
              lalu merancang sisanya.
            </span>
          </h2>

          <div className={styles.bottomRow}>
            <p className={styles.body}>
              Kami percaya ruang terbaik lahir dari percakapan, bukan dari
              sketsa. Tim kecil kami bekerja erat dengan setiap klien — dari
              program ruang hingga pemilihan bahan — agar hasil akhirnya terasa
              seperti milikmu, bukan milik kami.
            </p>

            <div className={styles.stats}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <p className={styles.statValue}>{stat.value}</p>
                  <p className={styles.statLabel}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
