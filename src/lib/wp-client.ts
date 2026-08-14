import { GraphQLClient } from "graphql-request";

const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

if (!endpoint) {
  throw new Error(
    "WORDPRESS_GRAPHQL_URL is not set. Copy .env.local.example to .env.local and fill it in."
  );
}

// Single shared client for server-side data fetching (RSC, route handlers).
// Do not import this from client components.
export const wpClient = new GraphQLClient(endpoint);
