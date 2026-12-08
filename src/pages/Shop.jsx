import { useEffect, useState } from "react";
import { categories } from "../data/categories.js";
import { getProducts } from "../services/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop({ onAdd }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts({ category, search })
      .then(data => { if (active) { setProducts(data); setError(""); } })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category, search]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">THOUGHTFUL FINDS · EVERYDAY VALUE</span><h1>Good things.<br /><em>Better living.</em></h1><p>Discover useful, well-designed essentials for wherever life takes you.</p><a href="#catalog" className="hero-link">Explore the collection <span>↘</span></a></div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-emoji">✳</div><span className="hero-note">CURATED<br />FOR YOU</span></div>
      </section>
      <section id="catalog" className="catalog">
        <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Find your next favorite.</h2></div><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products" /></label></div>
        <div className="filters" aria-label="Filter products">{categories.map(item => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
        {loading ? <p className="notice">Loading the collection…</p> : error ? <p className="notice error">{error}</p> : products.length ? <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <p className="notice">No products found. Try another search.</p>}
      </section>
    </>
  );
}