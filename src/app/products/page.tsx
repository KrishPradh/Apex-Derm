import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { productShowcase } from "@/data/product-showcase";

export const metadata: Metadata = {
  title: "Products",
  description: "An overview of Apex Derm's skincare and dermatology-focused product areas.",
};

export default function ProductsPage() {
  return (
    <div className="page-shell products-page">
      <section className="page-intro">
        <span className="eyebrow">Apex Derm / Products</span>
        <h1>Our featured <em>products.</em></h1>
        <p>Explore products from the Apex Derm range. For complete ingredients, directions, and product details, refer to the packaging.</p>
        <span className="intro-mark">PRODUCTS / 01</span>
      </section>
      <section className="product-overview section">
        <div className="section-heading product-section-heading">
          <div><span className="eyebrow">The Apex Derm range</span><h2>Product <em>spotlight.</em></h2></div>
          <p className="product-section-note">A visual introduction to selected products. This website is informational and does not process orders.</p>
        </div>
        <div className="product-grid">
          {productShowcase.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}
        </div>
      </section>
      <section className="product-note">
        <div><span className="eyebrow">Need specific information?</span><h2>We can help point <em>you in the right direction.</em></h2><p>For questions about a particular item, its ingredients, or how it should be used, check the packaging and contact Apex Derm.</p></div>
        <Link href="/contact/" className="button button-outline">Contact us <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  );
}