import type { Metadata } from "next";
import { getAllLayanans } from "@/lib/queries/layanan";
import LayananPageView from "./LayananPageView";

export const metadata: Metadata = {
  title: "Layanan — Atelier",
  description:
    "Layanan desain interior Atelier — konsultasi, desain 2D & 3D, custom furniture, hingga build & renovasi turnkey.",
};

export default async function LayananPage() {
  const layanans = await getAllLayanans();

  return <LayananPageView layanans={layanans} />;
}
