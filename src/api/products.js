
import { favoriteOverrides } from "./favorites";

const BASE_URL = "https://dummyjson.com/products";

export async function getProducts() {
  const response = await fetch(`${BASE_URL}?limit=30`);

  if (!response.ok) {
    throw new Error("Unable to load products. Please try again.");
  }

  const data = await response.json();

  return {
    ...data,
    products: [...data.products].reverse().map((product) => ({
      ...product,
      isFavorite: favoriteOverrides.get(product.id) ?? false,
    })),
  };
}

export async function getProduct(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Unable to load product details.");
  }

  const product = await response.json();

  return {
    ...product,
    isFavorite: favoriteOverrides.get(product.id) ?? false,
  };
}
