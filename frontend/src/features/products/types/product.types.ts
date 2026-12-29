import type { Document } from "@contentful/rich-text-types";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: Document;
  price: number;
  images: ProductImage[];
  category: {
    name: string;
    slug: string;
  } | null;
  featured: boolean;
  sku: string;
}
