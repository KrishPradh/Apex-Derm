import Image from "next/image";
import type { productShowcase } from "@/data/product-showcase";

type ShowcaseProduct = (typeof productShowcase)[number];

export function ProductCard({ product, index = 0 }: { product: ShowcaseProduct; index?: number }) {
  return (
    <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}>
      <div className="product-image-link product-photo">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 760px) 46vw, (max-width: 1050px) 30vw, 23vw" />
      </div>
      <div className="product-card-copy">
        <div className="product-card-meta"><span>{product.brand}</span><span>{product.detail}</span></div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
      </div>
    </article>
  );
}
