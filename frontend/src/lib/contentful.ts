import { createClient } from "contentful";

const space = import.meta.env.VITE_CONTENTFUL_SPACE_ID;
const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN;
const environment = import.meta.env.VITE_CONTENTFUL_ENVIRONMENT;

if (!space || !accessToken) {
  throw new Error("Missing Contentful environment variables");
}

export const contentfulClient = createClient({
  space,
  accessToken,
  environment: environment || "master",
}).withoutUnresolvableLinks;

export async function getProducts() {
  const response = await contentfulClient.getEntries({
    content_type: "product",
  });

  return response.items;
}
