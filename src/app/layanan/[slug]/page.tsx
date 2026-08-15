import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllLayanans,
  getLayananBySlug,
} from "@/lib/queries/layanan";
import LayananDetailView from "./LayananDetailView";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const layanan = await getLayananBySlug(slug);

  if (!layanan) {
    return { title: "Layanan — Atelier" };
  }

  return {
    title: `${layanan.title} — Atelier`,
    description:
      layanan.layananDetails?.deskripsiSingkat ||
      `Layanan ${layanan.title} oleh Atelier — jasa desain interior.`,
  };
}

export default async function LayananDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const layanan = await getLayananBySlug(slug);

  if (!layanan) {
    notFound();
  }

  const allLayanans = await getAllLayanans();
  const index = allLayanans.findIndex((l) => l.slug === slug);
  const related = allLayanans.filter((l) => l.slug !== slug).slice(0, 3);

  return (
    <LayananDetailView
      layanan={layanan}
      index={index >= 0 ? index + 1 : null}
      related={related}
    />
  );
}
