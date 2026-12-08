
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Heart,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";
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

  const { data, isPending, isError, error, refetch } = useQuery(
    productQueries.list()
  );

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
    <main className="min-h-screen bg-[#F5F1E9] text-[#29231F]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#E8DED1] bg-[#FFFDF9]/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-[#542D35] p-3 text-white">
              <ShoppingBag size={22} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#542D35]">
                Maison<span className="text-[#B58A52]">Market</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#96877B]">
                Everyday essentials
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setShowFavorites((current) => !current)}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              showFavorites
                ? "bg-[#542D35] text-white"
                : "bg-[#F0E7DC] text-[#542D35] hover:bg-[#E7D9CA]"
            }`}
          >
            <Heart
              size={18}
              fill={showFavorites ? "currentColor" : "none"}
            />
            <span className="hidden sm:inline">
              {showFavorites ? "All products" : "Favourites"}
            </span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {favoriteCount}
            </span>
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 lg:px-8">
        <section className="relative mb-10 overflow-hidden rounded-[2rem] bg-[#542D35] px-7 py-12 text-white md:px-14 md:py-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-32 right-36 h-64 w-64 rounded-full bg-[#B58A52]/15 blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E0BE8D]">
              <Sparkles size={17} />
              A more thoughtful way to shop
            </div>

            <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
              The little things
              <span className="block text-[#E0BE8D]">
                make a difference.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#E8D8D1] md:text-base">
              Discover a collection of everyday finds, save the
              pieces you love, and enjoy a simpler shopping experience.
            </p>

            <button
              onClick={() => {
                setShowFavorites(false);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#E0BE8D] px-6 py-3.5 text-sm font-bold text-[#542D35] transition hover:bg-white"
            >
              Explore collection
              <ArrowRight size={17} />
            </button>
          </div>
        </section>

        <OrderStatus />

        <section id="products" className="mt-14 scroll-mt-28">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A52]">
                Curated for everyday living
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-[#542D35]">
                {showFavorites ? "Your saved collection" : "Explore products"}
              </h2>

              <p className="mt-2 text-sm text-[#8D8178]">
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

      <footer className="border-t border-[#E8DED1] bg-[#FFFDF9] px-5 py-8 text-center text-sm text-[#96877B]">
        MaisonMarket · Simple finds for everyday living.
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
