
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { productQueries } from "./lib/queryOptions";
import ProductGrid from "./components/ProductGrid";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import OrderStatus from "./components/OrderStatus";
import ProductDetails from "./components/ProductDetails";
import useToggleFavorite from "./hooks/useToggleFavorite";

export default function App() {
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery(productQueries.list());

  const { toggleFavorite } = useToggleFavorite();

  const products = data?.products ?? [];

  const favoriteCount = products.filter(
    (product) => product.isFavorite
  ).length;

  const displayedProducts = showFavorites
    ? products.filter((product) => product.isFavorite)
    : products;

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

  function handleToggleFavorite(product) {
    toggleFavorite({
      productId: product.id,
      isFavorite: !product.isFavorite,
    });
  }

  return (
    <main className="min-h-screen bg-[#F8F6F3]">
      <header className="border-b border-[#EAE4E8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-[#29252B] p-3 text-white">
              <ShoppingBag size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#29252B]">
                Mini<span className="text-[#8B6F8E]">Shop</span>
              </h1>
              <p className="text-xs text-[#A49AA4]">
                Thoughtful finds, everyday
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setShowFavorites((current) => !current)}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
              showFavorites
                ? "bg-[#8B6F8E] text-white"
                : "bg-[#F0EAF0] text-[#8B6F8E] hover:bg-[#EAE0EA]"
            }`}
          >
            <Heart size={18} fill={showFavorites ? "currentColor" : "none"} />
            {showFavorites ? "All products" : "Favourites"}
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {favoriteCount}
            </span>
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <section className="mb-10 overflow-hidden rounded-3xl bg-[#29252B] px-7 py-10 text-white md:px-12 md:py-14">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#D8B7D8]">
              <Sparkles size={17} />
              YOUR EVERYDAY DISCOVERY
            </div>

            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Find something
              <span className="block text-[#D8B7D8]">
                worth keeping.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#D6CDD6] md:text-base">
              Explore our curated collection, save your favourites,
              and keep track of your latest order.
            </p>
          </div>
        </section>

        <OrderStatus />

        <section className="mt-12">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7795A]">
                Explore the collection
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#29252B]">
                {showFavorites ? "Your favourites" : "Popular products"}
              </h2>

              <p className="mt-2 text-sm text-[#817681]">
                {displayedProducts.length} products to discover
              </p>
            </div>
          </div>

          {isPending && <LoadingSkeleton />}

          {isError && (
            <ErrorMessage
              message={error.message}
              onRetry={() => refetch()}
            />
          )}

          {!isPending && !isError && (
            <ProductGrid
              products={displayedProducts}
              onToggleFavorite={handleToggleFavorite}
              onSelectProduct={(product) =>
                setSelectedProductId(product.id)
              }
            />
          )}
        </section>
      </div>

      <footer className="mt-16 border-t border-[#EAE4E8] bg-white px-5 py-7 text-center text-sm text-[#A49AA4]">
        MiniShop · Discover something lovely.
      </footer>

      {selectedProduct && (
        <ProductDetails
          productId={selectedProduct.id}
          onClose={() => setSelectedProductId(null)}
          isFavorite={Boolean(selectedProduct.isFavorite)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </main>
  );
}
