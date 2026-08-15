"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import styles from "./Proses.module.css";

export type ProsesStep = {
  nomor: string;
  judul: string;
  deskripsi: string;
};

type ProsesProps = {
  kicker: string;
  heading: string;
  flowTag: string;
  steps: ProsesStep[];
  className?: string;
};

export const PROSES_STEPS_HOME: ProsesStep[] = [
  {
    nomor: "01",
    judul: "Dengarkan",
    deskripsi:
      "Kami mulai dengan percakapan panjang — mendengar cara kamu hidup, bekerja, dan bercerita.",
  },
  {
    nomor: "02",
    judul: "Rancang",
    deskripsi:
      "Program ruang diuji lewat sketsa, model, dan material yang bisa kamu sentuh.",
  },
  {
    nomor: "03",
    judul: "Wujudkan",
    deskripsi:
      "Tim terpercaya mengawal pembangunan hingga detail terakhir selesai.",
  },
  {
    nomor: "04",
    judul: "Huni",
    deskripsi:
      "Kami kembali setelah kamu tinggal — memastikan ruang bekerja untukmu.",
  },
];

export default function Proses({
  kicker,
  heading,
  flowTag,
  steps,
  className,
}: ProsesProps) {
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
    <Section className={className}>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.headerRow}>
            <div>
              <p className={styles.kicker}>{kicker}</p>
              <h2 className={styles.heading}>{heading}</h2>
            </div>
            <p className={styles.flowTag}>{flowTag}</p>
          </div>

          <div className={styles.steps}>
            {steps.map((step) => (
              <div key={step.nomor} className={styles.step}>
                <span className={styles.tick} aria-hidden="true" />
                <p className={styles.number} aria-hidden="true">
                  {step.nomor}
                </p>
                <h3 className={styles.stepTitle}>{step.judul}</h3>
                <p className={styles.stepDesc}>{step.deskripsi}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
