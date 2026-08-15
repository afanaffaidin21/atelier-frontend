import type { Metadata } from "next";
import { getAllDesainers } from "@/lib/queries/desainer";
import TentangView from "./TentangView";

export const metadata: Metadata = {
  title: "Tentang Kami — Atelier",
  description:
    "Studio desain interior yang berdiri di Jakarta sejak 2015 — mendengarkan dulu, baru merancang. Kenali tim di balik Atelier.",
};

export default async function TentangPage() {
  const desainers = await getAllDesainers();

  return <TentangView desainers={desainers} />;
}
