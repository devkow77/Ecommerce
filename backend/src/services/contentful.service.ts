import { env } from "../config/env.js";
import type { CheckoutProduct } from "../types/checkout.types.js";
import { HttpError } from "../utils/httpError.js";

interface ContentfulLink {
  sys: {
    id: string;
  };
}

interface ContentfulAsset {
  sys: {
    id: string;
  };
  fields?: {
    description?: string;
    file?: {
      url?: string;
    };
  };
}

interface ContentfulProductEntry {
  sys: {
    id: string;
  };
  fields?: {
    name?: string;
    sku?: string;
    price?: number;
    images?: ContentfulLink[];
  };
}

interface ContentfulEntriesResponse {
  items?: ContentfulProductEntry[];
  includes?: {
    Asset?: ContentfulAsset[];
  };
}

const getContentfulConfig = () => {
  if (!env.contentfulSpaceId || !env.contentfulAccessToken) {
    throw new HttpError(
      500,
      "Product catalog is not configured. Add Contentful environment variables.",
    );
  }

  return {
    spaceId: env.contentfulSpaceId,
    accessToken: env.contentfulAccessToken,
    environment: env.contentfulEnvironment,
  };
};

const toImageUrl = (url: string | undefined) => {
  if (!url) {
    return null;
  }

  return url.startsWith("//") ? `https:${url}` : url;
};

/** Loads catalog products from Contentful so checkout prices stay on the server. */
export const getCheckoutProducts = async (
  productIds: string[],
): Promise<Map<string, CheckoutProduct>> => {
  const { spaceId, accessToken, environment } = getContentfulConfig();
  const params = new URLSearchParams({
    access_token: accessToken,
    content_type: "product",
    include: "1",
    limit: "100",
    "sys.id[in]": productIds.join(","),
  });

  const response = await fetch(
    `https://cdn.contentful.com/spaces/${spaceId}/environments/${environment}/entries?${params}`,
  );

  if (!response.ok) {
    throw new HttpError(502, "Could not load products for checkout.");
  }

  const data = (await response.json()) as ContentfulEntriesResponse;
  const assets = new Map(
    (data.includes?.Asset ?? []).map((asset) => [asset.sys.id, asset]),
  );
  const products = new Map<string, CheckoutProduct>();

  for (const entry of data.items ?? []) {
    const name = entry.fields?.name?.trim() ?? "";
    const price = entry.fields?.price;
    const firstImageId = entry.fields?.images?.[0]?.sys.id;
    const imageUrl = toImageUrl(
      firstImageId ? assets.get(firstImageId)?.fields?.file?.url : undefined,
    );

    if (!name || typeof price !== "number" || price <= 0) {
      continue;
    }

    products.set(entry.sys.id, {
      id: entry.sys.id,
      name,
      sku: entry.fields?.sku?.trim() ?? "",
      price,
      imageUrl,
    });
  }

  return products;
};
