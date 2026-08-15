import Link from "next/link";
import Container from "@/components/ui/Container";
import PortfolioCard from "@/components/ui/PortfolioCard";
import Section from "@/components/ui/Section";
import { getLatestPortfolios } from "@/lib/queries/portfolio";
import styles from "./PortfolioPreview.module.css";

const TAHUN = new Date().getFullYear().toString();

function toCardProps(
  portfolio: NonNullable<Awaited<ReturnType<typeof getLatestPortfolios>>[number]>
) {
  return {
    title: portfolio.title,
    imageUrl:
      portfolio.featuredImage?.node.sourceUrl ??
      "https://picsum.photos/seed/atelier-portfolio/1200/900",
    imageAlt:
      portfolio.featuredImage?.node.altText ??
      `Foto proyek ${portfolio.title}`,
    lokasi: portfolio.portfolioDetails?.lokasi ?? null,
    budgetRange:
      portfolio.portfolioDetails?.budgetRange?.join(" · ") ?? null,
    kategori: portfolio.kategoriProyeks?.nodes[0]?.name ?? null,
    slug: portfolio.slug,
    tahun: TAHUN,
  };
}

export default async function PortfolioPreview() {
  const portfolios = await getLatestPortfolios();
  const first = portfolios[0];
  const rest = portfolios.slice(1, 3);

  return (
    <Section>
      <Container>
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>N° 03 — Karya Terpilih</p>
            <h2 className={styles.heading}>Portofolio terpilih</h2>
          </div>
          <Link href="/portfolio" className={styles.allLink}>
            <span className={styles.allLabel}>Lihat Semua Portfolio</span>
            <span className={styles.allArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        {portfolios.length === 0 ? (
          <p className={styles.empty}>Belum ada portfolio untuk ditampilkan.</p>
        ) : (
          <div className={styles.masonry}>
            <PortfolioCard
              key={first.id}
              variant="large"
              {...toCardProps(first)}
            />
            {rest.length > 0 && (
              <div className={styles.column}>
                {rest.map((portfolio, index) => (
                  <PortfolioCard
                    key={portfolio.id}
                    variant={index === 0 ? "wide" : "medium"}
                    {...toCardProps(portfolio)}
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
