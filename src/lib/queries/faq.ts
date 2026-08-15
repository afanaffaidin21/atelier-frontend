import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";

export const ALL_FAQS_QUERY = gql`
  query AllFaqs {
    fAQS {
      nodes {
        id
        title
        content
      }
    }
  }
`;

export type FaqNode = {
  id: string;
  title: string;
  content: string;
};

export type AllFaqsResponse = {
  fAQS: {
    nodes: FaqNode[];
  };
};

export async function getAllFaqs(): Promise<FaqNode[]> {
  try {
    const data = await wpClient.request<AllFaqsResponse>(ALL_FAQS_QUERY);
    return data.fAQS?.nodes ?? [];
  } catch (error) {
    console.error("getAllFaqs failed:", error);
    return [];
  }
}
