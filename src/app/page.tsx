import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { productShowcase } from "@/data/product-showcase";

export default function HomePage() {
  return (
   <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Welcome to Apex Derm</span>
          <h1>Cosmetic care,<br /><em>made clearer.</em></h1>
          <p>We bring cosmetic and aesthetic products together with straightforward information, so you can get to know our company and the kinds of products we focus on.</p>
          <div className="hero-actions">
            <Link href="/products/" className="button button-primary">Explore product areas <ArrowRight size={17} /></Link>
            <Link href="/about/" className="button-link">Get to know us <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span>APEX DERM</span><span>Cosmetic and aesthetic products</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <div className="hero-sun" />
            <div className="hero-shape shape-back" />
            <div className="hero-shape shape-front" />
            <div className="hero-leaf leaf-one" />
            <div className="hero-leaf leaf-two" />
            <span className="hero-image-note">Care, with<br />clarity.</span>
          </div>
          <span className="hero-side-caption">A LITTLE ABOUT APEX DERM</span>
          <span className="hero-seal"><Sparkles size={16} /><span>COSMETIC<br />AESTHETIC<br />FOCUS</span></span>
        </div>
        <Link href="#product-areas" className="scroll-cue" aria-label="Scroll to explore"><ArrowDown size={16} /> Scroll to explore</Link>
      </section>

      <section className="intro-strip">
        <span className="eyebrow">What we do</span>
        <p>We make it easier to understand<br /><em>who we are and what we focus on.</em></p>
        <span className="intro-index">APEX DERM</span>
      </section>

      <section className="section categories-section featured-products-section" id="product-areas">
        <div className="section-heading">
          <div><span className="eyebrow">A look at our products</span><h2>Featured <em>products.</em></h2></div>
          <Link href="/products/" className="button-link">Explore products <ArrowUpRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {productShowcase.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}
        </div>
      </section>

      <section className="story-section">
        <div className="story-art">
          <div className="story-art-inner"><span className="story-number">APEX / DERM</span><div className="story-still-life"><span className="story-monogram">A</span></div><span className="story-caption">A clear point of view<br />on beauty.</span></div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">About Apex Derm</span>
          <h2>Cosmetic information,<br /><em>without the clutter.</em></h2>
          <p>Apex Derm is a cosmetic and aesthetic company. This website introduces the company and its product areas, with general information and no online ordering.</p>
          <Link href="/about/" className="button button-outline">Read about our company <ArrowRight size={16} /></Link>
          <span className="story-aside">CLEAR INFORMATION. A SIMPLE OVERVIEW.</span>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <div><span className="eyebrow">How we communicate</span><h2>Simple, useful, <em>transparent.</em></h2></div>
          <p className="section-side-copy">We want visitors to understand the company and its product focus through a simple, focused website.</p>
        </div>
        <div className="values-grid">
          <div><span>01</span><h3>Cosmetic and aesthetic focus</h3><p>We focus on cosmetic and aesthetic product areas.</p></div>
          <div><span>02</span><h3>Clear overview</h3><p>We keep this site focused on company and product information.</p></div>
          <div><span>03</span><h3>Product details</h3><p>For item-specific information, use the product label or contact the company.</p></div>
        </div>
      </section>

      <section className="home-contact">
        <div><span className="eyebrow">Have a question?</span><h2>We’d be glad to <em>hear from you.</em></h2></div>
        <Link href="/contact/" className="button button-primary">Contact Apex Derm <ArrowUpRight size={16} /></Link>
      </section>
    </>
  );
}
