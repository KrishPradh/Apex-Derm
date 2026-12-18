"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site-config";

const links = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/about/", label: "About us" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="announcement">
        <span>{siteConfig.announcement}</span>
        <span className="announcement-note">Apex Derm · Nepal</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link className="wordmark" href="/" aria-label="Apex Derm home">
            <Image className="brand-logo" src="/images/brand/Logo.png" alt="" width={48} height={48} priority />
            <span>apex<span className="wordmark-light">derm</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? "nav-link active" : "nav-link"}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link className="header-cta" href="/products/">Discover our products <span>↗</span></Link>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}<span>↗</span>
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark footer-wordmark" href="/">
            <Image className="brand-logo" src="/images/brand/Logo.png" alt="" width={48} height={48} />
            <span>apex<span className="wordmark-light">derm</span></span>
          </Link>
          <p>Skincare and dermatology-focused products, presented with clarity and care.</p>
          <a className="social-link" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={16} /> {siteConfig.instagramHandle}
          </a>
        </div>
        <div className="footer-column">
          <h3>Discover</h3>
          <Link href="/products/">Our products</Link>
          <Link href="/about/">About Apex Derm</Link>
          <Link href="/contact/">Contact</Link>
        </div>
        <div className="footer-column">
          <h3>Get in touch</h3>
          <p>Questions about Apex Derm or our product range?</p>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Message us on Instagram ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Apex Derm. All rights reserved.</span>
        <span>Skincare, considered.</span>
      </div>
    </footer>
  );
}
