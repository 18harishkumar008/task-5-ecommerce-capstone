export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-art" style={{ background: product.color }}>
        {product.tag && <span className="tag">{product.tag}</span>}
        <span className="product-emoji" aria-hidden="true">{product.icon}</span>
      </div>
      <div className="product-info">
        <div className="product-meta"><span>{product.category}</span><span>★ {product.rating}</span></div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><button onClick={() => onAdd(product)} type="button">Add to bag <span>+</span></button></div>
      </div>
    </article>
  );
}