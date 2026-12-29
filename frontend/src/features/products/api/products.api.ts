import { contentfulClient } from "../../../lib/contentful";
import type { ProductSkeleton } from "../../../types/contentful.types";
import type { Product } from "../types/product.types";

export async function getProducts(): Promise<Product[]> {
  const response = await contentfulClient.getEntries<ProductSkeleton>({
    content_type: "product",
    include: 2,
  });

  return response.items.map(({ sys, fields }) => ({
    id: sys.id,
    name: fields.name,
    slug: fields.slug,
    description: fields.description,
    price: fields.price,
    featured: fields.featured ?? false,
    sku: fields.sku,

    images: (fields.images ?? []).flatMap((image) => {
      if (!image?.fields) return [];

      const file = image.fields.file;

      if (!file?.url) return [];

      return [
        {
          url: file.url.startsWith("//") ? `https:${file.url}` : file.url,
          alt: image.fields.description || fields.name,
        },
      ];
    }),

    category: fields.category
      ? {
          name: fields.category.fields.name,
          slug: fields.category.fields.slug,
        }
      : null,
  }));
}
