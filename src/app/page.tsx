import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import Proses, { PROSES_STEPS_HOME } from "@/components/sections/Proses";
import LayananPreview from "@/components/sections/LayananPreview";
import TestimoniSection from "@/components/sections/TestimoniSection";
import CtaSection from "@/components/sections/CtaSection";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import styles from "./page.module.css";

// Minimal built-in field (no custom post types needed yet) — just to prove
// the Next.js -> WPGraphQL pipe works end to end.
const GENERAL_SETTINGS_QUERY = gql`
  query GeneralSettings {
    generalSettings {
      title
      description
    }
  }
`;

type GeneralSettingsResponse = {
  generalSettings: {
    title: string;
    description: string;
  };
};

export default async function Home() {
  let siteTitle = "";
  let siteDescription = "";
  let error: string | null = null;

  try {
    const data = await wpClient.request<GeneralSettingsResponse>(
      GENERAL_SETTINGS_QUERY
    );
    siteTitle = data.generalSettings.title;
    siteDescription = data.generalSettings.description;
  } catch (e) {
    error = e instanceof Error ? e.message : "Unknown error";
  }

  return (
    <>
      <Hero />
      <Manifesto />
      <PortfolioPreview />
      <Proses
        kicker="N° 04 — Proses"
        heading="Cara kami bekerja"
        flowTag="01 → 02 → 03 → 04"
        steps={PROSES_STEPS_HOME}
      />
      <LayananPreview />
      <TestimoniSection />
      <CtaSection />
      <Section>
        <Container>
          {error ? (
            <p className={styles.testError}>
              Gagal konek ke WPGraphQL: {error}
            </p>
          ) : (
            <div>
              <p className={styles.testLabel}>Dev check — WPGraphQL:</p>
              <p>
                Terhubung ke WordPress backend. Site title:{" "}
                <strong>{siteTitle}</strong> — {siteDescription}
              </p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
