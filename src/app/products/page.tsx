import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Products",
  description: "An overview of Apex Derm's skincare and dermatology-focused product areas.",
};

export default function ProductsPage() {
  return (
    <div className="page-shell products-page">
      <section className="page-intro">
        <span className="eyebrow">Apex Derm / Products</span>
        <h1>Our skincare <em>focus.</em></h1>
        <p>Get to know the product areas connected to Apex Derm. This is a general overview, not a product catalog—specific product names, ingredients, and directions should always be confirmed from the product packaging.</p>
        <span className="intro-mark">PRODUCT AREAS / 01</span>
      </section>
      <section className="product-overview section">
        <div className="section-heading">
          <div><span className="eyebrow">Product areas</span><h2>Skincare, in <em>four parts.</em></h2></div>
          <p className="section-side-copy">Learn about the broad categories we focus on. Product availability and item details are not listed on this informational website.</p>
        </div>
        <div className="product-grid">
          {categories.map((category) => <ProductCard key={category.name} category={category} />)}
        </div>
      </section>
      <section className="product-note">
        <div><span className="eyebrow">Need specific information?</span><h2>We can help point <em>you in the right direction.</em></h2><p>For questions about a particular item, its ingredients, or how it should be used, check the packaging and contact Apex Derm.</p></div>
        <Link href="/contact/" className="button button-outline">Contact us <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  );
}