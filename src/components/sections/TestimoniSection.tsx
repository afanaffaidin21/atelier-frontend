import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import TestimoniCard from "@/components/ui/TestimoniCard";
import { getAllTestimonis } from "@/lib/queries/testimoni";
import styles from "./TestimoniSection.module.css";

export default async function TestimoniSection() {
  const testimonis = (await getAllTestimonis()).slice(0, 3);
  const featured = testimonis[0];
  const rest = testimonis.slice(1, 3);

  return (
    <Section className={styles.section}>
      <Container>
        <p className={styles.kicker}>N° 06 — Kata Mereka</p>

        {testimonis.length === 0 ? (
          <p className={styles.empty}>Belum ada testimoni untuk ditampilkan.</p>
        ) : (
          <div
            className={`${styles.layout} ${rest.length === 0 ? styles.layoutSingle : ""}`}
          >
            <div className={styles.featuredCol}>
              <TestimoniCard
                variant="featured"
                nama={featured.title}
                isiTestimoni={featured.testimoniDetails?.isiTestimoni ?? ""}
                proyekTerkait={
                  featured.testimoniDetails?.proyekTerkait?.nodes[0]?.title ??
                  null
                }
              />
            </div>
            {rest.length > 0 && (
              <div className={styles.smallCol}>
                {rest.map((testimoni) => (
                  <TestimoniCard
                    key={testimoni.id}
                    variant="small"
                    nama={testimoni.title}
                    isiTestimoni={
                      testimoni.testimoniDetails?.isiTestimoni ?? ""
                    }
                    proyekTerkait={
                      testimoni.testimoniDetails?.proyekTerkait?.nodes[0]
                        ?.title ?? null
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
