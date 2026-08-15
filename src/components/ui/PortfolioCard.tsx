import Link from "next/link";
import Image from "next/image";
import styles from "./PortfolioCard.module.css";

type PortfolioCardProps = {
  title: string;
  imageUrl: string;
  imageAlt: string;
  lokasi: string | null;
  budgetRange: string | null;
  kategori: string | null;
  slug: string;
  variant: "large" | "wide" | "medium" | "grid";
  tahun: string;
  headingLevel?: 2 | 3;
};

export default function PortfolioCard({
  title,
  imageUrl,
  imageAlt,
  lokasi,
  budgetRange,
  kategori,
  slug,
  variant,
  tahun,
  headingLevel = 3,
}: PortfolioCardProps) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  const isLarge = variant === "large";
  const categoryLine = [kategori, lokasi?.toUpperCase()]
    .filter(Boolean)
    .join(" — ");

  const sizes =
    variant === "grid"
      ? "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
      : isLarge
        ? "(max-width: 767px) 100vw, 45vw"
        : "(max-width: 767px) 100vw, 55vw";

  return (
    <Link
      href={`/portfolio/${slug}`}
      className={`${styles.card} ${styles[`card${variant[0].toUpperCase()}${variant.slice(1)}`]}`}
    >
      <Image
        src={imageUrl}
        alt={imageAlt || title}
        fill
        sizes={sizes}
        className={styles.image}
      />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.label}>
        {categoryLine && <p className={styles.category}>{categoryLine}</p>}
        <HeadingTag className={`${styles.name} ${isLarge ? styles.nameLarge : styles.nameCompact}`}>
          {title}
        </HeadingTag>
        {isLarge && budgetRange && (
          <p className={styles.detail}>{budgetRange}</p>
        )}
      </div>
      {isLarge && <p className={styles.year}>{tahun}</p>}
    </Link>
  );
}
