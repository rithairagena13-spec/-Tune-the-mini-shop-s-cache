
const BASE_URL = "https://dummyjson.com/products";
const STORAGE_KEY = "maisonmarket-favorites";

function loadFavorites() {
  try {
    return new Map(
      JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
    );
  } catch {
    return new Map();
  }
}

export const favoriteOverrides = loadFavorites();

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

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...favoriteOverrides])
  );

  return {
    ...product,
    isFavorite,
  };
}
