import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

app.use(express.json());

const products = [
  { id: 1, name: "Studio Headphones", category: "Audio", price: 2499, rating: 4.8, color: "#dbeafe", icon: "🎧", description: "Comfortable over-ear sound for study, work and everyday listening.", tag: "Popular" },
  { id: 2, name: "Everyday Backpack", category: "Accessories", price: 1899, rating: 4.6, color: "#fce7f3", icon: "🎒", description: "A lightweight everyday bag with room for all your essentials.", tag: "Bestseller" },
  { id: 3, name: "Smart Desk Lamp", category: "Home", price: 1299, rating: 4.5, color: "#fef3c7", icon: "💡", description: "A clean, adjustable lamp for a more focused workspace.", tag: "New" },
  { id: 4, name: "Fitness Watch", category: "Tech", price: 3299, rating: 4.7, color: "#dcfce7", icon: "⌚", description: "Track daily activity and keep your routine on schedule.", tag: "Popular" },
  { id: 5, name: "Minimal Sneakers", category: "Fashion", price: 2799, rating: 4.4, color: "#ede9fe", icon: "👟", description: "Versatile everyday sneakers with a simple modern look.", tag: "" },
  { id: 6, name: "Travel Bottle", category: "Accessories", price: 599, rating: 4.3, color: "#cffafe", icon: "🧴", description: "A reusable bottle designed for commutes and day trips.", tag: "" }
];

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/products", (req, res) => {
  const category = req.query.category;
  const search = String(req.query.search || "").toLowerCase();
  let result = products;
  if (category && category !== "All") result = result.filter(p => p.category === category);
  if (search) result = result.filter(p => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search));
  res.json(result);
});

app.use(express.static(path.join(root, "dist")));
app.get("*", (_req, res) => res.sendFile(path.join(root, "dist", "index.html")));

app.listen(PORT, () => console.log(`Northstar server running on port ${PORT}`));