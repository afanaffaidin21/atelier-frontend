import Link from "next/link";
import styles from "./LayananCard.module.css";

type LayananCardProps = {
  nomor: string;
  title: string;
  deskripsiSingkat: string | null;
  harga: string | null;
  itemTermasuk?: string | null;
  slug: string;
  headingLevel?: 2 | 3;
};

export default function LayananCard({
  nomor,
  title,
  deskripsiSingkat,
  harga,
  itemTermasuk,
  slug,
  headingLevel = 3,
}: LayananCardProps) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  const items = (itemTermasuk ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);

  return (
    <Link href={`/layanan/${slug}`} className={styles.row}>
      <span className={styles.number}>{nomor}</span>
      <div className={styles.titleCol}>
        <HeadingTag className={styles.title}>{title}</HeadingTag>
      </div>
      <div className={styles.descCol}>
        {deskripsiSingkat && (
          <p className={styles.description}>{deskripsiSingkat}</p>
        )}
        {items.length > 0 && (
          <p className={styles.includes}>
            Termasuk — {items.join(" · ")}
          </p>
        )}
        {harga && <p className={styles.price}>{harga}</p>}
      </div>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}
