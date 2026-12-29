import { notFound } from "next/navigation";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.id === slug);
  if (!product) return { title: "MAQAR | Product" };
  return {
    title: `${product.name.en} (${product.sku}) — MAQAR | مقر`,
    description: product.shortDesc.en,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.id === slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailClient product={product} />;
}
