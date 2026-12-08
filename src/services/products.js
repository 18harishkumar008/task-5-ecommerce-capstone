export async function getProducts({ category = "All", search = "" } = {}) {
  const params = new URLSearchParams();
  if (category !== "All") params.set("category", category);
  if (search.trim()) params.set("search", search.trim());
  const response = await fetch(`/api/products?${params.toString()}`);
  if (!response.ok) throw new Error("Could not load products. Please try again.");
  return response.json();
}