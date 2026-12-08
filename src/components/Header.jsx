import { NavLink } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <header className="topbar">
      <NavLink className="brand" to="/" aria-label="Northstar home"><span className="brand-mark">N</span> northstar<span className="brand-dot">.</span></NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Shop</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <div className="cart-pill" aria-label={`${cartCount} items in cart`}>Bag <span>{cartCount}</span></div>
    </header>
  );
}