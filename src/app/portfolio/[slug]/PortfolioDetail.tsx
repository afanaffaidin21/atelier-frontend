"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PortfolioCard from "@/components/ui/PortfolioCard";
import Section from "@/components/ui/Section";
import { CONTACT } from "@/lib/constants";
import type {
  DesainerNode,
  GalleryImage,
} from "@/lib/queries/portfolio";
import styles from "./page.module.css";

type RelatedCard = {
  title: string;
  imageUrl: string;
  imageAlt: string;
  lokasi: string | null;
  budgetRange: string | null;
  kategori: string | null;
  slug: string;
  tahun: string;
};

type PortfolioDetailProps = {
  title: string;
  kategori: string | null;
  lokasi: string | null;
  luasArea: number | null;
  budgetRange: string[] | null;
  konsepHtml: string | null;
  subheading: string;
  imageUrl: string;
  imageAlt: string;
  tahun: string;
  gallery: GalleryImage[];
  desainer: DesainerNode | null;
  related: RelatedCard[];
};

export default function PortfolioDetail({
  title,
  kategori,
  lokasi,
  luasArea,
  budgetRange,
  konsepHtml,
  subheading,
  imageUrl,
  imageAlt,
  tahun,
  gallery,
  desainer,
  related,
}: PortfolioDetailProps) {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const categoryLine = [kategori, lokasi?.toUpperCase()]
    .filter(Boolean)
    .join(" — ");

  const captionRight = [kategori?.toUpperCase(), luasArea != null ? `${luasArea} M²` : null]
    .filter(Boolean)
    .join(" · ");

  const specRows: Array<{ label: string; value: string }> = [];
  if (lokasi) specRows.push({ label: "Lokasi", value: lokasi });
  if (luasArea != null) {
    specRows.push({ label: "Luas Area", value: `${luasArea} m²` });
  }
  if (budgetRange && budgetRange.length > 0) {
    specRows.push({ label: "Budget", value: budgetRange.join(" · ") });
  }
  if (kategori) {
    specRows.push({ label: "Kategori", value: kategori.toUpperCase() });
  }

  const desainerInitial = desainer?.title.trim().charAt(0).toUpperCase() ?? "";

  return (
    <Section>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.backRow}>
            <p className={styles.backKicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 02 — Karya
            </p>
            <Link href="/portfolio" className={styles.backLink}>
              ← Kembali ke Karya
            </Link>
          </div>

          <div className={styles.heroHeader}>
            <div className={styles.heroLeft}>
              <p className={styles.heroCategory}>
                {categoryLine || "Proyek"}
              </p>
              <h1 className={styles.heroTitle}>{title}</h1>
              {subheading && <p className={styles.heroSub}>{subheading}</p>}
            </div>
            <div className={styles.heroRight}>
              <p className={styles.coordNote}>{lokasi?.toUpperCase()}</p>
              <p className={styles.year}>{tahun}</p>
            </div>
          </div>

          <div className={styles.titleBlock}>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Proyek</p>
              <p className={styles.tbValue}>{kategori?.toUpperCase() ?? "—"}</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Lokasi</p>
              <p className={styles.tbValue}>{lokasi ?? "—"}</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Tanggal</p>
              <p className={styles.tbValue}>{tahun}</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Luas</p>
              <p className={styles.tbValue}>
                {luasArea != null ? `${luasArea} m²` : "—"}
              </p>
            </div>
          </div>

          <div className={styles.figureBlock}>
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
                src={imageUrl}
                alt={imageAlt}
                fill
                sizes="100vw"
                className={styles.image}
              />
            </div>
            <div className={styles.caption}>
              <span>FIG. 01 — {title.toUpperCase()}</span>
              <span>{captionRight}</span>
            </div>
          </div>

          {konsepHtml && (
            <div className={styles.konsep}>
              <p className={styles.sectionKicker}>
                <span className={styles.kickerDot} aria-hidden="true" />
                N° 03 — Konsep
              </p>
              <div
                className={styles.konsepBody}
                dangerouslySetInnerHTML={{ __html: konsepHtml }}
              />
            </div>
          )}

          {specRows.length > 0 && (
            <div className={styles.specBlock}>
              <div className={styles.specHeader}>
                <span className={styles.specHeaderTitle}>Spesifikasi</span>
                <span className={styles.specHeaderNote}>Data Teknis</span>
              </div>
              {specRows.map((row) => (
                <div key={row.label} className={styles.specRow}>
                  <div className={styles.specLabel}>{row.label}</div>
                  <div className={styles.specValue}>{row.value}</div>
                </div>
              ))}
            </div>
          )}

          {gallery.length > 0 && (
            <div className={styles.galleryBlock}>
              <p className={styles.sectionKicker}>
                <span className={styles.kickerDot} aria-hidden="true" />
                N° 05 — Dokumentasi
              </p>

              <figure className={styles.galleryBig}>
                <Image
                  src={gallery[0].sourceUrl}
                  alt={gallery[0].altText || `Dokumentasi ${title}`}
                  fill
                  sizes="100vw"
                  className={styles.image}
                />
              </figure>
              <div className={styles.caption}>
                <span>FIG. 02</span>
                {gallery[0].altText && <span>{gallery[0].altText}</span>}
              </div>

              {gallery.length > 1 && (
                <div className={styles.galleryGrid}>
                  {gallery.slice(1, 5).map((img, index) => (
                    <figure key={img.sourceUrl} className={styles.galleryItem}>
                      <Image
                        src={img.sourceUrl}
                        alt={img.altText || `Dokumentasi ${title}`}
                        fill
                        sizes="(max-width: 767px) 100vw, 50vw"
                        className={styles.image}
                      />
                    </figure>
                  ))}
                </div>
              )}
            </div>
          )}

          {desainer && (
            <div className={styles.desainerBlock}>
              <p className={styles.sectionKicker}>
                <span className={styles.kickerDot} aria-hidden="true" />
                N° 06 — Desainer
              </p>
              <div className={styles.desainerRow}>
                <div className={styles.desainerPortrait}>
                  {desainer.featuredImage?.node.sourceUrl ? (
                    <Image
                      src={desainer.featuredImage.node.sourceUrl}
                      alt={
                        desainer.featuredImage.node.altText || desainer.title
                      }
                      fill
                      sizes="120px"
                      className={styles.image}
                    />
                  ) : (
                    <span className={styles.portraitFallback} aria-hidden="true">
                      {desainerInitial}
                    </span>
                  )}
                </div>
                <div className={styles.desainerInfo}>
                  <p className={styles.desainerName}>{desainer.title}</p>
                  {desainer.desainerDetails?.posisi && (
                    <p className={styles.desainerRole}>
                      {desainer.desainerDetails.posisi.toUpperCase()}
                    </p>
                  )}
                  {desainer.desainerDetails?.spesialisasi &&
                    desainer.desainerDetails.spesialisasi.length > 0 && (
                      <p className={styles.desainerSpec}>
                        {desainer.desainerDetails.spesialisasi.join(" · ")}
                      </p>
                    )}
                </div>
              </div>
            </div>
          )}
        </Container>

        <div className={styles.cta}>
          <Container>
            <p className={styles.ctaKicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 07 — Mulai
            </p>
            <h2 className={styles.ctaHeading}>
              Punya proyek serupa dalam pikiran?
            </h2>
            <p className={styles.ctaSub}>
              Jadwalkan konsultasi awal — gratis, tanpa komitmen. Kami dengarkan
              dulu, lalu rancang bersama.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/kontak">Konsultasi Gratis</Button>
              <a href={`mailto:${CONTACT.email}`} className={styles.ctaEmail}>
                {CONTACT.email}
                <span className={styles.ctaEmailArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </Container>
        </div>

        {related.length > 0 && (
          <Container className={styles.relatedBlock}>
            <div className={styles.relatedHeader}>
              <div>
                <p className={styles.sectionKicker}>
                  <span className={styles.kickerDot} aria-hidden="true" />
                  N° 08 — Karya Lain
                </p>
                <h2 className={styles.relatedHeading}>Karya lain</h2>
              </div>
              <Link href="/portfolio" className={styles.relatedLink}>
                <span className={styles.relatedLinkLabel}>Lihat Semua</span>
                <span className={styles.relatedLinkArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((card) => (
                <PortfolioCard key={card.slug} variant="grid" {...card} />
              ))}
            </div>
          </Container>
        )}
      </div>
    </Section>
  );
}
