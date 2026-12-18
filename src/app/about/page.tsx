import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Apex Derm",
  description: "Learn about Apex Derm and its focus on skincare and dermatology-related products.",
};

export default function AboutPage() {
  return (
    <div className="page-shell editorial-page">
      <section className="page-intro about-intro">
        <span className="eyebrow">Apex Derm / About</span>
        <h1>Skincare with<br /><em>clarity and care.</em></h1>
        <p>Apex Derm is focused on skincare and dermatology-related products. We created this simple overview to introduce our company, explain our product areas, and make it easy to get in touch.</p>
        <span className="intro-mark">ABOUT APEX DERM</span>
      </section>
      <section className="about-feature">
        <div className="about-art"><span className="about-art-word">APEX<br />DERM</span><span className="about-art-index">A CONSIDERED EDIT</span></div>
        <div className="about-copy"><span className="eyebrow">What we do</span><h2>We focus on <em>skincare.</em></h2><p>Our work centres on skincare and dermatology-focused products. We want people to be able to understand the range at a glance and find clear information about the company behind it.</p><p>This website is an informational overview. It does not offer online ordering, payments, or personal medical advice. For details about a specific product, please refer to its packaging or get in touch with Apex Derm.</p></div>
      </section>
      <section className="values-section about-values">
        <div className="section-heading"><div><span className="eyebrow">Our approach</span><h2>Useful information, <em>made simple.</em></h2></div></div>
        <div className="values-grid">
          <div><span>01</span><h3>Skincare first</h3><p>Our company and product overview stays centred on skincare.</p></div>
          <div><span>02</span><h3>Clear communication</h3><p>We keep this website straightforward and easy to navigate.</p></div>
          <div><span>03</span><h3>Questions welcome</h3><p>Contact us for company or product enquiries.</p></div>
        </div>
      </section>
      <section className="about-cta"><div><span className="eyebrow">Keep exploring</span><h2>See our product <em>areas.</em></h2></div><Link href="/products/" className="button button-primary">View products <ArrowRight size={16} /></Link><Link href="/contact/" className="about-contact-link">Get in touch <ArrowUpRight size={15} /></Link></section>
    </div>
  );
}
