import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { Eyebrow } from "@/components/ui";

const description = "Explore Airport Chaos, a flight game for iOS, and RETAKE Party, a photo game for friends on one iPhone.";

export const metadata: Metadata = {
  title: "Products",
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | Vaden Consultancy",
    description,
    url: "/products",
    images: ["/og.png"],
  },
};

export default function ProductsPage() {
  return (
    <section className="hero-night relative overflow-hidden text-white">
      <div className="site-container relative py-14 sm:py-20">
        <Eyebrow inverse>Vaden Consultancy</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-.06em] sm:text-7xl">Our products</h1>
        <ProductGrid />
      </div>
    </section>
  );
}
