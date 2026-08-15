"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { DesainerNode } from "@/lib/queries/desainer";
import styles from "./page.module.css";

type TentangViewProps = {
  desainers: DesainerNode[];
};

const STATS = [
  { value: "2015", label: "Berdiri di Jakarta" },
  { value: "60+", label: "Proyek Selesai" },
  { value: "02", label: "Studio — JKT & Bali" },
];

const CERITA = [
  "Atelier berdiri di Jakarta pada 2015, dari keyakinan sederhana: ruang yang baik tidak lahir dari template, tapi dari percakapan yang jujur dengan orang yang akan tinggal di dalamnya.",
  "Kami mulai sebagai tim kecil yang lebih suka mendengar daripada mendikte. Setiap proyek dimulai dengan pertanyaan, bukan mood board — bagaimana kamu benar-benar hidup, bekerja, dan bergerak di ruang itu. Baru dari sana kami merancang.",
  "Seiring waktu, cara kerja ini membawa kami mengerjakan lebih dari 60 proyek — dari kamar tidur anak hingga kantor startup, dari renovasi rumah lama hingga kafe baru — dan membuka studio kedua di Bali. Tapi filosofinya tetap sama: dengarkan dulu, baru rancang.",
];

type SocialLink = { label: string; url: string };

function getSocialLinks(desainer: DesainerNode): SocialLink[] {
  const details = desainer.desainerDetails;
  if (!details) return [];

  return [
    details.url_instagram && { label: "Instagram", url: details.url_instagram },
    details.url_whatsapp && { label: "WhatsApp", url: details.url_whatsapp },
    details.url_linkedin && { label: "LinkedIn", url: details.url_linkedin },
  ].filter(Boolean) as SocialLink[];
}

export default function TentangView({ desainers }: TentangViewProps) {
  const ceritaRef = useRef<HTMLDivElement>(null);
  const timRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ceritaRef.current;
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

  useEffect(() => {
    const el = timRef.current;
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
    <>
      <Section className={styles.ceritaSection}>
        <span className={styles.watermark} aria-hidden="true">
          2015
        </span>
        <div ref={ceritaRef} className={styles.ceritaWrap}>
          <Container>
            <div className={styles.headerRow}>
              <p className={styles.sheetLabel}>N° 01 — Tentang Kami</p>
              <p className={styles.sinceLabel}>Sejak 2015</p>
            </div>

            <h1 className={styles.headline}>
              <span className={styles.headlineLine}>Dari percakapan,</span>
              <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
                menjadi ruang.
              </span>
            </h1>

            <div className={styles.ceritaBody}>
              {CERITA.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className={styles.stats}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <p className={styles.statValue}>{stat.value}</p>
                  <p className={styles.statLabel}>{stat.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </Section>

      <Section>
        <div ref={timRef} className={styles.timWrap}>
          <Container>
            <div className={styles.timHeader}>
              <div>
                <p className={styles.sheetLabel}>N° 02 — Tim</p>
                <h2 className={styles.timHeading}>
                  Orang-orang di balik Atelier
                </h2>
              </div>
            </div>

            {desainers.length === 0 ? (
              <p className={styles.empty}>
                Belum ada profil tim untuk ditampilkan.
              </p>
            ) : (
              <div className={styles.grid}>
                {desainers.map((desainer) => {
                  const socialLinks = getSocialLinks(desainer);
                  const initial =
                    desainer.title.trim().charAt(0).toUpperCase() ?? "";

                  return (
                    <article key={desainer.id} className={styles.card}>
                      <div className={styles.portrait}>
                        {desainer.featuredImage?.node.sourceUrl ? (
                          <Image
                            src={desainer.featuredImage.node.sourceUrl}
                            alt={
                              desainer.featuredImage.node.altText ||
                              desainer.title
                            }
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                            className={styles.portraitImage}
                          />
                        ) : (
                          <span
                            className={styles.portraitFallback}
                            aria-hidden="true"
                          >
                            {initial}
                          </span>
                        )}
                      </div>
                      <h3 className={styles.cardName}>{desainer.title}</h3>
                      {desainer.desainerDetails?.posisi && (
                        <p className={styles.cardRole}>
                          {desainer.desainerDetails.posisi.toUpperCase()}
                        </p>
                      )}
                      {desainer.desainerDetails?.spesialisasi &&
                        desainer.desainerDetails.spesialisasi.length > 0 && (
                          <p className={styles.cardSpec}>
                            {desainer.desainerDetails.spesialisasi.join(" · ")}
                          </p>
                        )}
                      {socialLinks.length > 0 && (
                        <p className={styles.cardSocial}>
                          {socialLinks.map((link, i) => (
                            <span key={link.url}>
                              {i > 0 && " · "}
                              <a
                                className={styles.cardSocialLink}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {link.label}
                              </a>
                            </span>
                          ))}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </Container>
        </div>
      </Section>
    </>
  );
}
