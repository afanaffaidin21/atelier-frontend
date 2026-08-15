import { gql } from "graphql-request";
import { wpClient } from "@/lib/wp-client";

export const LATEST_PORTFOLIOS_QUERY = gql`
  query LatestPortfolios {
    portfolios(first: 3) {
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
        portfolioDetails {
          lokasi
          budgetRange
        }
        kategoriProyeks {
          nodes {
            name
          }
        }
      }
    }
  }
`;

export const ALL_PORTFOLIOS_QUERY = gql`
  query AllPortfolios {
    portfolios {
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
        portfolioDetails {
          lokasi
          budgetRange
        }
        kategoriProyeks {
          nodes {
            name
            slug
          }
        }
      }
    }
  }
`;

export const PORTFOLIO_BY_SLUG_QUERY = gql`
  query PortfolioBySlug($slug: String!) {
    portfolioBy(slug: $slug) {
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
      portfolioDetails {
        lokasi
        luasArea
        budgetRange
        konsepDesain
        desainer {
          nodes {
            ... on Desainer {
              title
              slug
              featuredImage {
                node {
                  sourceUrl
                  altText
                }
              }
              desainerDetails {
                posisi
                spesialisasi
              }
            }
          }
        }
      }
      kategoriProyeks {
        nodes {
          name
          slug
        }
      }
    }
  }
`;

export const PORTFOLIO_GALLERY_QUERY = gql`
  query PortfolioGallery($parentId: ID!) {
    mediaItems(where: { parent: $parentId }) {
      nodes {
        sourceUrl
        altText
      }
    }
  }
`;

export type PortfolioNode = {
  id: string;
  slug: string;
  title: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  portfolioDetails: {
    lokasi: string | null;
    budgetRange: string[] | null;
  } | null;
  kategoriProyeks: {
    nodes: Array<{ name: string; slug?: string }>;
  } | null;
};

export type LatestPortfoliosResponse = {
  portfolios: {
    nodes: PortfolioNode[];
  };
};

export type DesainerNode = {
  title: string;
  slug: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  desainerDetails: {
    posisi: string | null;
    spesialisasi: string[] | null;
  } | null;
};

export type PortfolioDetailNode = {
  id: string;
  databaseId: number;
  slug: string;
  title: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText: string;
    };
  } | null;
  portfolioDetails: {
    lokasi: string | null;
    luasArea: number | null;
    budgetRange: string[] | null;
    konsepDesain: string | null;
    desainer: {
      nodes: DesainerNode[];
    } | null;
  } | null;
  kategoriProyeks: {
    nodes: Array<{ name: string; slug?: string }>;
  } | null;
};

export type PortfolioBySlugResponse = {
  portfolioBy: PortfolioDetailNode | null;
};

export type GalleryImage = {
  sourceUrl: string;
  altText: string;
};

export type PortfolioGalleryResponse = {
  mediaItems: {
    nodes: GalleryImage[];
  };
};

export async function getLatestPortfolios(): Promise<PortfolioNode[]> {
  try {
    const data = await wpClient.request<LatestPortfoliosResponse>(
      LATEST_PORTFOLIOS_QUERY
    );
    return data.portfolios?.nodes ?? [];
  } catch (error) {
    console.error("getLatestPortfolios failed:", error);
    return [];
  }
}

export async function getAllPortfolios(): Promise<PortfolioNode[]> {
  try {
    const data = await wpClient.request<LatestPortfoliosResponse>(
      ALL_PORTFOLIOS_QUERY
    );
    return data.portfolios?.nodes ?? [];
  } catch (error) {
    console.error("getAllPortfolios failed:", error);
    return [];
  }
}

export async function getPortfolioBySlug(
  slug: string
): Promise<PortfolioDetailNode | null> {
  try {
    const data = await wpClient.request<PortfolioBySlugResponse>(
      PORTFOLIO_BY_SLUG_QUERY,
      { slug }
    );
    return data.portfolioBy ?? null;
  } catch (error) {
    console.error("getPortfolioBySlug failed:", error);
    return null;
  }
}

export async function getPortfolioGallery(
  databaseId: number
): Promise<GalleryImage[]> {
  try {
    const data = await wpClient.request<PortfolioGalleryResponse>(
      PORTFOLIO_GALLERY_QUERY,
      { parentId: databaseId }
    );
    return data.mediaItems?.nodes ?? [];
  } catch (error) {
    console.error("getPortfolioGallery failed:", error);
    return [];
  }
}
