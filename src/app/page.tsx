import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";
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
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Atelier Frontend</h1>
        {error ? (
          <p style={{ color: "crimson" }}>
            Gagal konek ke WPGraphQL: {error}
          </p>
        ) : (
          <div>
            <p>Terhubung ke WordPress backend.</p>
            <p>
              Site title: <strong>{siteTitle}</strong>
            </p>
            <p>Description: {siteDescription}</p>
          </div>
        )}
      </main>
    </div>
  );
}
