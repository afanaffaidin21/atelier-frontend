"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { FaqNode } from "@/lib/queries/faq";
import styles from "./page.module.css";

type FaqViewProps = {
  faqs: FaqNode[];
};

export default function FaqView({ faqs }: FaqViewProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">
        {faqs.length || 0}
      </span>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.header}>
            <p className={styles.kicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 01 — FAQ
            </p>
            <h1 className={styles.heading}>Pertanyaan Umum</h1>
            <p className={styles.subheading}>
              Jawaban singkat untuk hal-hal yang paling sering ditanyakan
              sebelum memulai proyek. Klik pertanyaan untuk membuka jawabannya.
            </p>
          </div>

          {faqs.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyText}>
                Belum ada pertanyaan yang tersedia saat ini. Hubungi kami
                langsung lewat halaman Kontak.
              </p>
              <Button href="/kontak">Hubungi Kami</Button>
            </div>
          ) : (
            <>
              <ul className={styles.list}>
                {faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  const buttonId = `faq-button-${index}`;
                  const panelId = `faq-panel-${index}`;

                  return (
                    <li key={faq.id} className={styles.item}>
                      <button
                        type="button"
                        id={buttonId}
                        className={styles.questionRow}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex(isOpen ? null : index)
                        }
                      >
                        <span className={styles.itemNumber} aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className={styles.itemTitle}>{faq.title}</span>
                        <span
                          className={`${styles.icon} ${
                            isOpen ? styles.iconOpen : ""
                          }`}
                          aria-hidden="true"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M8 1v14M1 8h14"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                          </svg>
                        </span>
                      </button>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`${styles.panel} ${
                          isOpen ? styles.panelOpen : ""
                        }`}
                      >
                        <div className={styles.panelInner}>
                          <div
                            className={styles.answer}
                            dangerouslySetInnerHTML={{ __html: faq.content }}
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.footerRow}>
                <p className={styles.footerText}>
                  Masih ada pertanyaan lain?
                </p>
                <Link href="/kontak" className={styles.footerLink}>
                  <span className={styles.footerLinkLabel}>Hubungi Kami</span>
                  <span className={styles.footerLinkArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </>
          )}
        </Container>
      </div>
    </Section>
  );
}
