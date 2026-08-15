import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";

export const ALL_TESTIMONIS_QUERY = gql`
  query AllTestimonis {
    testimonis {
      nodes {
        id
        title
        testimoniDetails {
          isiTestimoni
          rating
          proyekTerkait {
            nodes {
              ... on Portfolio {
                title
              }
            }
          }
        }
      }
    }
  }
`;

export type TestimoniNode = {
  id: string;
  title: string;
  testimoniDetails: {
    isiTestimoni: string | null;
    rating: string[] | null;
    proyekTerkait: {
      nodes: Array<{
        title: string;
      }>;
    } | null;
  } | null;
};

export type AllTestimonisResponse = {
  testimonis: {
    nodes: TestimoniNode[];
  };
};

export async function getAllTestimonis(): Promise<TestimoniNode[]> {
  try {
    const data = await wpClient.request<AllTestimonisResponse>(
      ALL_TESTIMONIS_QUERY
    );
    return data.testimonis?.nodes ?? [];
  } catch (error) {
    console.error("getAllTestimonis failed:", error);
    return [];
  }
}
