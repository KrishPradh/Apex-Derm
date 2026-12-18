import type { categories } from "@/data/categories";

export function ProductArtwork({ tone, compact = false }: { tone: string; compact?: boolean }) {
  return (
    <div className={`product-artwork tone-${tone}${compact ? " artwork-compact" : ""}`} aria-hidden="true">
      <span className="artwork-orbit" />
      <span className="artwork-plinth" />
      <span className="artwork-vessel">
        <span className="vessel-cap" />
        <span className="vessel-label"><i>APEX</i><b>DERM</b></span>
      </span>
      <span className="artwork-numeral">A</span>
    </div>
  );
}

type ProductCategory = (typeof categories)[number];

export function ProductCard({ category }: { category: ProductCategory }) {
  const anchor = category.name.toLowerCase();
  return (
    <article className="product-card" id={anchor}>
      <div className="product-image-link" aria-hidden="true">
        <ProductArtwork tone={category.tone} />
      </div>
      <div className="product-card-copy">
        <div className="product-card-meta"><span>{category.detail}</span><span>{category.mark}</span></div>
        <h3 className="product-name">{category.name}</h3>
        <p className="product-description">{category.description}</p>
      </div>
    </article>
  );
}
