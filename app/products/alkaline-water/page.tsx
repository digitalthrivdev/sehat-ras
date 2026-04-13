import type { Metadata } from "next";
import ProductLanding from "../../components/ProductLanding";
import { getProductBySlug } from "../../../lib/products";

const siteUrl = "https://sehatras.com";

const product = getProductBySlug("alkaline-water")!;

export const metadata: Metadata = {
  title: `${product.name} — Order & details`,
  description: product.desc,
  openGraph: {
    title: `${product.name} | Sehat Ras`,
    description: product.desc,
    url: `${siteUrl}/products/alkaline-water`,
    type: "website",
  },
  alternates: {
    canonical: `${siteUrl}/products/alkaline-water`,
  },
};

export default function AlkalineWaterProductPage() {
  return <ProductLanding product={product} />;
}
