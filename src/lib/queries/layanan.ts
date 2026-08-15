import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";

export const ALL_LAYANANS_QUERY = gql`
  query AllLayanans {
    layanans {
      nodes {
        id
        slug
        title
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        layananDetails {
          deskripsiSingkat
          harga
          itemTermasuk
        }
      }
    }
  }
`;

export const LAYANAN_BY_SLUG_QUERY = gql`
  query LayananBySlug($slug: String!) {
    layanans(where: { name: $slug }) {
      nodes {
        id
        databaseId
        slug
        title
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        layananDetails {
          deskripsiSingkat
          itemTermasuk
          harga
        }
      }
    }
  }
`;

export type LayananNode = {
  id: string;
  slug: string;
  title: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  layananDetails: {
    deskripsiSingkat: string | null;
    harga: string | null;
    itemTermasuk: string | null;
  } | null;
};

export type AllLayanansResponse = {
  layanans: {
    nodes: LayananNode[];
  };
};

export type LayananDetailNode = LayananNode & {
  databaseId: number;
};

export type LayananBySlugResponse = {
  layanans: {
    nodes: LayananDetailNode[];
  };
};

export async function getAllLayanans(): Promise<LayananNode[]> {
  try {
    const data = await wpClient.request<AllLayanansResponse>(
      ALL_LAYANANS_QUERY
    );
    return data.layanans?.nodes ?? [];
  } catch (error) {
    console.error("getAllLayanans failed:", error);
    return [];
  }
}

export async function getLayananBySlug(
  slug: string
): Promise<LayananDetailNode | null> {
  try {
    const data = await wpClient.request<LayananBySlugResponse>(
      LAYANAN_BY_SLUG_QUERY,
      { slug }
    );
    return data.layanans?.nodes?.[0] ?? null;
  } catch (error) {
    console.error("getLayananBySlug failed:", error);
    return null;
  }
}
