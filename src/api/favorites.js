
const BASE_URL = "https://dummyjson.com/products";

export const favoriteOverrides = new Map();

export async function updateFavorite(productId, isFavorite) {
  const response = await fetch(`${BASE_URL}/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ isFavorite }),
  });

  if (!response.ok) {
    throw new Error("Unable to update favourite. Please try again.");
  }

  const product = await response.json();

  favoriteOverrides.set(productId, isFavorite);

  return {
    ...product,
    isFavorite,
  };
}
