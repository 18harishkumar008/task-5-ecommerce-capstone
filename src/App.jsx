import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Shop from "./pages/Shop.jsx";
import About from "./pages/About.jsx";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  return <div className="app-shell"><Header cartCount={cartCount} /><Routes><Route path="/" element={<Shop onAdd={() => setCartCount(n => n + 1)} />} /><Route path="/about" element={<About />} /><Route path="*" element={<main className="about-page"><h1>Page not found</h1><a href="/">Return to shop</a></main>} /></Routes><footer className="footer"><span>northstar<span className="brand-dot">.</span></span><span>Designed for everyday discovery.</span><span>© 2026 Northstar</span></footer></div>;
}