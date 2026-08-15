"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import styles from "./Hero.module.css";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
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
    <Section className={styles.hero}>
      <div className={`${styles.gridLine} ${styles.gridLineLeft}`} aria-hidden="true" />
      <div className={`${styles.gridLine} ${styles.gridLineRight}`} aria-hidden="true" />
      <Container>
        <div ref={textRef} className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.kicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              Studio Desain Interior — Jakarta &amp; Bali
            </p>

            <h1 className={styles.headline}>
              <span className={styles.headlineLine}>Ruang yang</span>
              <span className={styles.headlineLine}>menceritakan</span>
              <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
                kisahmu.
              </span>
            </h1>

            <p className={styles.body}>
              Kami mendesain hunian dan ruang komersial dari konsultasi hingga
              eksekusi — agar setiap sudut terasa nyaman dipakai sehari-hari,
              bukan sekadar tampak rapi di foto.
            </p>

            <div className={styles.ctas}>
              <Button href="/portfolio">Lihat Portfolio</Button>
              <Link href="/portfolio" className={styles.textLink}>
                Jelajahi karya ↓
              </Link>
            </div>

            <p className={styles.coord}>
              −6.2000° S, 106.8166° T — JAKARTA
            </p>
          </div>

          <div className={styles.figureCol}>
            <div className={styles.dimLine} aria-hidden="true">
              <span>6200</span>
              <span className={styles.dimRule} />
              <span>MM</span>
            </div>
            <div className={styles.figure}>
              <span className={`${styles.tick} ${styles.tickTopLeft}`} aria-hidden="true" />
              <span className={`${styles.tick} ${styles.tickTopRight}`} aria-hidden="true" />
              <span className={`${styles.tick} ${styles.tickBottomLeft}`} aria-hidden="true" />
              <span className={`${styles.tick} ${styles.tickBottomRight}`} aria-hidden="true" />
              <Image
                src="/images/hero.png"
                alt="Ruang tamu dengan desain interior modern"
                width={740}
                height={698}
                className={styles.image}
              />
            </div>
            <div className={styles.caption} aria-hidden="true">
              <span>FIG. 01 — RUANG TAMU, KEMANG</span>
              <span>SKALA 1:50</span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
