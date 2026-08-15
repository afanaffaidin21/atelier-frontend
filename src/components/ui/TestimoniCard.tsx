import styles from "./TestimoniCard.module.css";

type TestimoniCardProps = {
  nama: string;
  isiTestimoni: string;
  proyekTerkait: string | null;
  variant: "featured" | "small";
};

export default function TestimoniCard({
  nama,
  isiTestimoni,
  proyekTerkait,
  variant,
}: TestimoniCardProps) {
  const isFeatured = variant === "featured";
  const attribution = [nama, proyekTerkait].filter(Boolean).join(" — ");

  return (
    <figure className={`${styles.card} ${isFeatured ? styles.featured : styles.small}`}>
      {isFeatured && (
        <span className={styles.quoteMark} aria-hidden="true">
          “
        </span>
      )}
      <blockquote className={styles.quote}>{isiTestimoni}</blockquote>
      {attribution && (
        <figcaption className={styles.attribution}>{attribution}</figcaption>
      )}
    </figure>
  );
}
