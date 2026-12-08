
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { X, Heart, Star, PackageCheck } from "lucide-react";
import { productQueries } from "../lib/queryOptions";
import { queryKeys } from "../lib/queryKeys";

export default function ProductDetails({
  productId,
  onClose,
  isFavorite,
  onToggleFavorite,
}) {
  const queryClient = useQueryClient();
  const listKey = queryKeys.products.list();

  const { data: product, isPending, isError } = useQuery({
    ...productQueries.detail(productId),
    initialData: () =>
      queryClient
        .getQueryData(listKey)
        ?.products.find((item) => item.id === productId),
    initialDataUpdatedAt: () =>
      queryClient.getQueryState(listKey)?.dataUpdatedAt,
  });

  if (isPending || isError || !product) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-[#29231F]/65 p-4 backdrop-blur-sm">
        <div className="rounded-2xl bg-[#FFFDF9] p-8 text-center">
          {isPending ? (
            "Loading product details..."
          ) : (
            <>
              <p className="font-semibold text-[#542D35]">
                Unable to load product details.
              </p>
              <button
                onClick={onClose}
                className="mt-4 rounded-xl bg-[#542D35] px-5 py-2 text-white"
              >
                Close
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[#29231F]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        className="relative grid max-h-[90vh] w-full max-w-4xl gap-8 overflow-y-auto rounded-3xl border border-[#E8DED1] bg-[#FFFDF9] p-6 shadow-2xl md:grid-cols-2 md:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-5 top-5 z-10 rounded-full bg-[#F0E7DC] p-2.5 text-[#542D35] transition hover:bg-[#E3D3C1]"
        >
          <X size={20} />
        </button>

        <div className="flex min-h-72 items-center justify-center rounded-2xl bg-[#F0E7DC] p-8">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-80 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B58A52]">
            <PackageCheck size={16} />
            Product details
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-[#967E6B]">
            {product.category}
          </p>

          <h2
            id="product-title"
            className="mt-3 text-3xl font-extrabold leading-tight text-[#542D35]"
          >
            {product.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#81766D]">
            {product.description}
          </p>

          <div className="mt-5 flex items-center gap-2 text-[#B58A52]">
            <Star size={17} fill="currentColor" />
            <span className="font-bold">{product.rating}</span>
            <span className="text-sm text-[#A99C90]">/ 5</span>
          </div>

          <p className="mt-5 text-3xl font-extrabold text-[#542D35]">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={() => onToggleFavorite(product)}
            className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-[#542D35] px-5 py-3.5 font-semibold text-white transition hover:bg-[#754653]"
          >
            <Heart
              size={19}
              fill={isFavorite ? "currentColor" : "none"}
            />
            {isFavorite ? "Remove favourite" : "Add to favourites"}
          </button>
        </div>
      </section>
    </div>
  );
}
