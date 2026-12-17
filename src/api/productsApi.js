const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(signal) {
  const response = await fetch(`${BASE_URL}?limit=100`, { signal });

  if (!response.ok) {
    throw new Error("Failed to load products.");
  }

  const data = await response.json();
  return data.products;
}

export async function fetchProduct(id, signal) {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Product not found.");
    }
    throw new Error("Failed to load product.");
  }

  return await response.json();
}