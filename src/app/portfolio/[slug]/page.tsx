import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllPortfolios,
  getPortfolioBySlug,
  getPortfolioGallery,
  type PortfolioNode,
} from "@/lib/queries/portfolio";
import PortfolioDetail from "./PortfolioDetail";

const TAHUN = new Date().getFullYear().toString();

type PageProps = {
  params: Promise<{ slug: string }>;
};

function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

function toCardProps(portfolio: PortfolioNode) {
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

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await getPortfolioBySlug(slug);

  if (!portfolio) {
    return { title: "Portfolio — Atelier" };
  }

  const konsep = stripHtml(portfolio.portfolioDetails?.konsepDesain);
  const description =
    truncate(konsep, 155) ||
    `Proyek ${portfolio.title} oleh Atelier — jasa desain interior.`;

  return {
    title: `${portfolio.title} — Atelier`,
    description,
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = await getPortfolioBySlug(slug);

  if (!portfolio) {
    notFound();
  }

  const gallery = await getPortfolioGallery(portfolio.databaseId);
  const konsep = stripHtml(portfolio.portfolioDetails?.konsepDesain);
  const kategori = portfolio.kategoriProyeks?.nodes[0]?.name ?? null;
  const desainer = portfolio.portfolioDetails?.desainer?.nodes?.[0] ?? null;

  const currentCategorySlugs = new Set(
    portfolio.kategoriProyeks?.nodes.map((k) => k.slug).filter(Boolean) ?? []
  );
  const related = (await getAllPortfolios())
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      card: toCardProps(p),
      match: (p.kategoriProyeks?.nodes ?? []).filter(
        (k) => k.slug && currentCategorySlugs.has(k.slug)
      ).length,
    }))
    .sort((a, b) => b.match - a.match)
    .slice(0, 3)
    .map((x) => x.card);

  return (
    <PortfolioDetail
      title={portfolio.title}
      kategori={kategori}
      lokasi={portfolio.portfolioDetails?.lokasi ?? null}
      luasArea={portfolio.portfolioDetails?.luasArea ?? null}
      budgetRange={portfolio.portfolioDetails?.budgetRange ?? null}
      konsepHtml={portfolio.portfolioDetails?.konsepDesain ?? null}
      subheading={truncate(konsep, 140)}
      imageUrl={
        portfolio.featuredImage?.node.sourceUrl ??
        `https://picsum.photos/seed/atelier-detail-${slug}/1600/900`
      }
      imageAlt={
        portfolio.featuredImage?.node.altText ??
        `Foto proyek ${portfolio.title}`
      }
      tahun={TAHUN}
      gallery={gallery}
      desainer={desainer}
      related={related}
    />
  );
}
