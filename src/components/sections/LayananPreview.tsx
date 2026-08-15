import Link from "next/link";
import Container from "@/components/ui/Container";
import LayananCard from "@/components/ui/LayananCard";
import Section from "@/components/ui/Section";
import { getAllLayanans } from "@/lib/queries/layanan";
import styles from "./LayananPreview.module.css";

export default async function LayananPreview() {
  const layanans = await getAllLayanans();

  return (
    <Section>
      <Container>
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>N° 05 — Layanan</p>
            <h2 className={styles.heading}>Yang kami kerjakan</h2>
          </div>
          <Link href="/layanan" className={styles.allLink}>
            <span className={styles.allLabel}>Lihat Semua Layanan</span>
            <span className={styles.allArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        {layanans.length === 0 ? (
          <p className={styles.empty}>Belum ada layanan untuk ditampilkan.</p>
        ) : (
          <div className={styles.list}>
            {layanans.map((layanan, index) => (
              <LayananCard
                key={layanan.id}
                nomor={String(index + 1).padStart(2, "0")}
                title={layanan.title}
                deskripsiSingkat={
                  layanan.layananDetails?.deskripsiSingkat ?? null
                }
                harga={layanan.layananDetails?.harga ?? null}
                slug={layanan.slug}
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
