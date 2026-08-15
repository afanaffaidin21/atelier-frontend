"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { CONTACT } from "@/lib/constants";
import styles from "./CtaSection.module.css";

export default function CtaSection() {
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
    <section className={styles.section}>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <p className={styles.kicker}>N° 07 — Ada Proyek dalam Pikiran?</p>
          <h2 className={styles.heading}>Mari mulai proyekmu.</h2>
          <p className={styles.sub}>
            Jadwalkan konsultasi awal — gratis, tanpa komitmen. Kami dengarkan
            dulu, lalu rancang bersama.
          </p>
          <div className={styles.ctaRow}>
            <Button href="/kontak">Mulai Percakapan</Button>
            <a
              href={`mailto:${CONTACT.email}`}
              className={styles.emailLink}
            >
              {CONTACT.email}
              <span className={styles.emailArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
