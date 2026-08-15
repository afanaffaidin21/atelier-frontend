"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import LayananCard from "@/components/ui/LayananCard";
import Proses from "@/components/sections/Proses";
import Section from "@/components/ui/Section";
import { CONTACT } from "@/lib/constants";
import type {
  LayananDetailNode,
  LayananNode,
} from "@/lib/queries/layanan";
import { LAYANAN_STEPS } from "../LayananPageView";
import styles from "./page.module.css";

type LayananDetailViewProps = {
  layanan: LayananDetailNode;
  index: number | null;
  related: LayananNode[];
};

function stripHargaPrefix(harga: string | null): string {
  if (!harga) return "";
  return harga.replace(/^mulai dari\s*/i, "").trim();
}

export default function LayananDetailView({
  layanan,
  index,
  related,
}: LayananDetailViewProps) {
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

  const harga = layanan.layananDetails?.harga ?? null;
  const hargaUtama = stripHargaPrefix(harga);
  const deskripsi = layanan.layananDetails?.deskripsiSingkat ?? null;
  const items = (layanan.layananDetails?.itemTermasuk ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
  const sheetNumber = index != null ? String(index).padStart(2, "0") : "01";

  return (
    <Section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">
        {sheetNumber}
      </span>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.backRow}>
            <p className={styles.backKicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 02 — Layanan / {sheetNumber}
            </p>
            <Link href="/layanan" className={styles.backLink}>
              ← Kembali ke Layanan
            </Link>
          </div>

          <div className={styles.heroHeader}>
            <div className={styles.heroLeft}>
              <p className={styles.heroCategory}>
                Layanan Inti — Studio Atelier
              </p>
              <h1 className={styles.heroTitle}>{layanan.title}</h1>
              {deskripsi && <p className={styles.heroSub}>{deskripsi}</p>}
            </div>
            <div className={styles.heroRight}>
              <p className={styles.priceLabel}>Mulai Dari</p>
              <p className={styles.price}>{hargaUtama || harga || "—"}</p>
              <p className={styles.priceNote}>Konsultasi Awal Gratis</p>
            </div>
          </div>

          <div className={styles.titleBlock}>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Layanan</p>
              <p className={styles.tbValue}>{layanan.title.toUpperCase()}</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Harga</p>
              <p className={styles.tbValue}>{harga ?? "—"}</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Studio</p>
              <p className={styles.tbValue}>Jakarta & Bali</p>
            </div>
            <div className={styles.tbCell}>
              <p className={styles.tbLabel}>Sejak</p>
              <p className={styles.tbValue}>2015</p>
            </div>
          </div>

          <div className={styles.tentang}>
            <p className={styles.sectionKicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 03 — Tentang Layanan
            </p>
            {deskripsi && <p className={styles.lead}>{deskripsi}</p>}
          </div>

          {items.length > 0 && (
            <div className={styles.itemTable}>
              <div className={styles.specHeader}>
                <span className={styles.specHeaderTitle}>Item Termasuk</span>
                <span className={styles.specHeaderNote}>Cakupan Layanan</span>
              </div>
              {items.map((item, i) => (
                <div key={item} className={styles.itemRow}>
                  <div className={styles.itemLabel}>
                    Item {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className={styles.itemValue}>{item}</div>
                </div>
              ))}
            </div>
          )}
        </Container>

        <Proses
          kicker="N° 05 — Proses"
          heading="Bagaimana kami mengerjakan ini"
          flowTag="01 → 02 → 03 → 04"
          steps={LAYANAN_STEPS}
        />

        <div className={styles.cta}>
          <Container>
            <p className={styles.ctaKicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              N° 06 — Mulai
            </p>
            <h2 className={styles.ctaHeading}>
              Tertarik dengan layanan ini?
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
                  N° 07 — Layanan Lain
                </p>
                <h2 className={styles.relatedHeading}>Layanan lain</h2>
              </div>
              <Link href="/layanan" className={styles.relatedLink}>
                <span className={styles.relatedLinkLabel}>Lihat Semua</span>
                <span className={styles.relatedLinkArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <div className={styles.relatedList}>
              {related.map((layananItem, i) => (
                <LayananCard
                  key={layananItem.id}
                  nomor={String(i + 1).padStart(2, "0")}
                  title={layananItem.title}
                  deskripsiSingkat={
                    layananItem.layananDetails?.deskripsiSingkat ?? null
                  }
                  harga={layananItem.layananDetails?.harga ?? null}
                  slug={layananItem.slug}
                />
              ))}
            </div>
          </Container>
        )}
      </div>
    </Section>
  );
}
