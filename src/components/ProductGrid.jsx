
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  favorites,
  onToggleFavorite,
  onSelectProduct,
}) {
  if (!products?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D8CDD8] bg-white p-12 text-center">
        <p className="font-semibold text-[#29252B]">
          No products found
        </p>
        <p className="mt-2 text-sm text-[#817681]">
          Try refreshing the page.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={Boolean(product.isFavorite)}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
}
