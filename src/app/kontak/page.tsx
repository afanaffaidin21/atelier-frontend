import type { Metadata } from "next";
import KontakForm from "./KontakForm";

export const metadata: Metadata = {
  title: "Kontak — Atelier",
  description:
    "Hubungi Atelier untuk konsultasi desain interior — gratis dan tanpa komitmen. Kirim pesan langsung lewat WhatsApp.",
};

export default function KontakPage() {
  return <KontakForm />;
}
