import type { EntryFieldTypes, EntrySkeletonType } from "contentful";

export interface CategoryFields {
  name: EntryFieldTypes.Symbol;
  slug: EntryFieldTypes.Symbol;
  description?: EntryFieldTypes.Text;
  image?: EntryFieldTypes.AssetLink;
}

export type CategorySkeleton = EntrySkeletonType<CategoryFields, "category">;

export interface ProductFields {
  name: EntryFieldTypes.Symbol;
  slug: EntryFieldTypes.Symbol;
  description: EntryFieldTypes.RichText;
  price: EntryFieldTypes.Number;
  images: EntryFieldTypes.Array<EntryFieldTypes.AssetLink>;
  category: EntryFieldTypes.EntryLink<CategorySkeleton>;
  featured?: EntryFieldTypes.Boolean;
  sku: EntryFieldTypes.Symbol;
}

export type ProductSkeleton = EntrySkeletonType<ProductFields, "product">;
