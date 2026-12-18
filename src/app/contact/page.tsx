import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = { title: "Contact", description: "Contact Apex Derm with a company or product question." };

export default function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <section className="page-intro">
        <span className="eyebrow">Apex Derm / Contact</span>
        <h1>Get in <em>touch.</em></h1>
        <p>Have a question about Apex Derm or its product areas? Reach out through our social channel or use the contact details listed here.</p>
      </section>
      <div className="contact-layout">
        <div className="contact-details">
          <span className="eyebrow">Say hello</span>
          <h2>We’re here to <em>connect.</em></h2>
          <p>For company and product questions, contact Apex Derm on Instagram. We’ll add more contact options here when they are available.</p>
          <div className="contact-detail-list">
            <div><Instagram size={17} /><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a></div>
            {siteConfig.contactEmail && <div><Mail size={17} /><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></div>}
            {siteConfig.contactPhone && <div><Phone size={17} /><a href={`tel:${siteConfig.contactPhone}`}>{siteConfig.contactPhone}</a></div>}
          </div>
        </div>
        <aside className="contact-note">
          <span className="eyebrow">Apex Derm on Instagram</span>
          <h2>Follow along, or <em>send us a message.</em></h2>
          <p>Instagram is the current public contact channel listed for Apex Derm.</p>
          <a className="button button-primary" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Visit {siteConfig.instagramHandle} <ArrowUpRight size={16} /></a>
          <Link className="contact-back-link" href="/products/">Explore product areas</Link>
        </aside>
      </div>
    </div>
  );
}
