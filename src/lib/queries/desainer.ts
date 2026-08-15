import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";

export const ALL_DESAINERS_QUERY = gql`
  query AllDesainers {
    desainers {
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
        desainerDetails {
          posisi
          spesialisasi
          url_instagram
          url_whatsapp
          url_linkedin
        }
      }
    }
  }
`;

export type DesainerNode = {
  id: string;
  slug: string;
  title: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  desainerDetails: {
    posisi: string | null;
    spesialisasi: string[] | null;
    url_instagram: string | null;
    url_whatsapp: string | null;
    url_linkedin: string | null;
  } | null;
};

export type AllDesainersResponse = {
  desainers: {
    nodes: DesainerNode[];
  };
};

export async function getAllDesainers(): Promise<DesainerNode[]> {
  try {
    const data = await wpClient.request<AllDesainersResponse>(
      ALL_DESAINERS_QUERY
    );
    return data.desainers?.nodes ?? [];
  } catch (error) {
    console.error("getAllDesainers failed:", error);
    return [];
  }
}
