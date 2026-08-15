import type { Metadata } from "next";
import { getAllFaqs } from "@/lib/queries/faq";
import FaqView from "./FaqView";

export const metadata: Metadata = {
  title: "FAQ — Atelier",
  description:
    "Pertanyaan umum seputar layanan desain interior Atelier — konsultasi, biaya, proses kerja, dan jangkauan proyek.",
};

export default async function FaqPage() {
  const faqs = await getAllFaqs();

  return <FaqView faqs={faqs} />;
}
