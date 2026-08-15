"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import LayananCard from "@/components/ui/LayananCard";
import Proses from "@/components/sections/Proses";
import Section from "@/components/ui/Section";
import type { LayananNode } from "@/lib/queries/layanan";
import styles from "./page.module.css";

type LayananPageViewProps = {
  layanans: LayananNode[];
};

export const LAYANAN_STEPS = [
  {
    nomor: "01",
    judul: "Konsultasi",
    deskripsi:
      "Sesi 1-on-1 membahas kebutuhan, gaya, dan anggaran sebelum proyek dimulai.",
  },
  {
    nomor: "02",
    judul: "Rancang",
    deskripsi:
      "Konsep, denah, dan render 3D disusun hingga kamu yakin dengan hasilnya.",
  },
  {
    nomor: "03",
    judul: "Eksekusi",
    deskripsi:
      "Produksi dan pengerjaan diawasi tim kami hingga detail terakhir selesai.",
  },
  {
    nomor: "04",
    judul: "Serah Terima",
    deskripsi:
      "Ruang siap dipakai — kami tetap mendampingi setelah semuanya beres.",
  },
];

const TITLE_BLOCK_CELLS = [
  "Layanan — Atelier",
  "Jakarta & Bali",
  "Sejak 2015",
  "Konsultasi Gratis",
];

export default function LayananPageView({ layanans }: LayananPageViewProps) {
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

  const count = layanans.length;
  const countPadded = String(count).padStart(2, "0");

  return (
    <Section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">
        {count}
      </span>
      <div ref={wrapRef} className={styles.wrap}>
        <Container>
          <div className={styles.headerBlock}>
            <div className={styles.kickerRow}>
              <p className={styles.kicker}>
                <span className={styles.kickerDot} aria-hidden="true" />
                N° 01 — Layanan
              </p>
              <p className={styles.kickerNote}>
                {count} Layanan — Satu Studio
              </p>
            </div>

            <div className={styles.headingRow}>
              <div>
                <h1 className={styles.heading}>Yang kami kerjakan</h1>
              </div>
              <div className={styles.indexBlock}>
                <p className={styles.indexNum}>{count}</p>
                <p className={styles.indexLabel}>Layanan Inti</p>
              </div>
            </div>
          </div>

          <div className={styles.legendRow}>
            <p className={styles.legendLeft}>
              Daftar Layanan — 01/{countPadded}
            </p>
            <span className={styles.legendSpacer} aria-hidden="true" />
            <p className={styles.legendRight}>
              <span>Harga Mulai — Konsultasi</span>
              <span>Awal Gratis</span>
            </p>
          </div>

          {count === 0 ? (
            <p className={styles.empty}>
              Belum ada layanan untuk ditampilkan.
            </p>
          ) : (
            <div className={styles.serviceList}>
              {layanans.map((layanan, index) => (
                <LayananCard
                  key={layanan.id}
                  nomor={String(index + 1).padStart(2, "0")}
                  title={layanan.title}
                  deskripsiSingkat={
                    layanan.layananDetails?.deskripsiSingkat ?? null
                  }
                  itemTermasuk={layanan.layananDetails?.itemTermasuk ?? null}
                  harga={layanan.layananDetails?.harga ?? null}
                  slug={layanan.slug}
                  headingLevel={2}
                />
              ))}
            </div>
          )}
        </Container>

        <Proses
          className={styles.prosesSection}
          kicker="N° 02 — Proses"
          heading="Alur kerja kami"
          flowTag="01 → 02 → 03 → 04"
          steps={LAYANAN_STEPS}
        />

        <Container>
          <div className={styles.titleBlock}>
            {TITLE_BLOCK_CELLS.map((cell) => (
              <div key={cell} className={styles.titleCell}>
                {cell}
              </div>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
