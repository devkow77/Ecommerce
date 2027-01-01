import { contentfulClient } from "../../../lib/contentful";
import type { CategorySkeleton } from "../../../types/contentful.types";
import type { Category } from "../types/category.types";

export async function getCategories(): Promise<Category[]> {
  const response = await contentfulClient.getEntries<CategorySkeleton>({
    content_type: "category",
    order: ["fields.name"],
  });

  return response.items.flatMap(({ sys, fields }) => {
    if (!fields.name || !fields.slug) return [];

    return [
      {
        id: sys.id,
        name: fields.name,
        slug: fields.slug,
      },
    ];
  });
}
