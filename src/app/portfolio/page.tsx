import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PortfolioCard from "@/components/ui/PortfolioCard";
import Section from "@/components/ui/Section";
import { getAllPortfolios } from "@/lib/queries/portfolio";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Portfolio — Atelier",
  description:
    "Jelajahi seluruh proyek desain interior Atelier — hunian dan ruang komersial, dari konsultasi hingga eksekusi.",
};

const TAHUN = new Date().getFullYear().toString();

type PageProps = {
  searchParams: Promise<{ kategori?: string }>;
};

function toCardProps(portfolio: Awaited<ReturnType<typeof getAllPortfolios>>[number]) {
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

export default async function PortfolioPage({ searchParams }: PageProps) {
  const { kategori } = await searchParams;
  const allPortfolios = await getAllPortfolios();

  const categories = Array.from(
    new Map(
      allPortfolios
        .flatMap((p) => p.kategoriProyeks?.nodes ?? [])
        .filter((k): k is { name: string; slug: string } => Boolean(k.slug))
        .map((k) => [k.slug, k])
    ).values()
  ).sort((a, b) => a.name.localeCompare(b.name));

  const countBySlug = new Map<string, number>();
  for (const portfolio of allPortfolios) {
    for (const k of portfolio.kategoriProyeks?.nodes ?? []) {
      if (!k.slug) continue;
      countBySlug.set(k.slug, (countBySlug.get(k.slug) ?? 0) + 1);
    }
  }

  const activeSlug = kategori ?? null;
  const filtered = activeSlug
    ? allPortfolios.filter((p) =>
        p.kategoriProyeks?.nodes.some((k) => k.slug === activeSlug)
      )
    : allPortfolios;

  return (
    <Section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">
        {allPortfolios.length}
      </span>
      <Container>
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>N° 01 — Karya</p>
            <h1 className={styles.heading}>Semua Karya</h1>
            <p className={styles.subheading}>
              Proyek hunian dan komersial yang kami kerjakan, dari konsep
              hingga eksekusi.
            </p>
          </div>
          <div className={styles.indexBlock}>
            <p className={styles.indexNum}>{allPortfolios.length}</p>
            <p className={styles.indexLabel}>Proyek Total</p>
          </div>
        </div>

        <nav aria-label="Filter kategori proyek" className={styles.filters}>
          <Link
            href="/portfolio"
            className={`${styles.filter} ${
              activeSlug === null ? styles.filterActive : ""
            }`}
          >
            <span className={styles.filterDot} aria-hidden="true" />
            Semua
            <span className={styles.filterCount}>{allPortfolios.length}</span>
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/portfolio?kategori=${category.slug}`}
              className={`${styles.filter} ${
                activeSlug === category.slug ? styles.filterActive : ""
              }`}
            >
              <span className={styles.filterDot} aria-hidden="true" />
              {category.name}
              <span className={styles.filterCount}>
                {countBySlug.get(category.slug) ?? 0}
              </span>
            </Link>
          ))}
        </nav>

        {filtered.length === 0 ? (
          <p className={styles.empty}>
            Belum ada proyek untuk kategori ini.
          </p>
        ) : (
          <div className={styles.grid}>
            {filtered.map((portfolio) => (
              <PortfolioCard
                key={portfolio.id}
                variant="grid"
                headingLevel={2}
                {...toCardProps(portfolio)}
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
