
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { X, Heart, Star } from "lucide-react";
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

  if (isPending) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
        <div className="rounded-2xl bg-white p-8">
          Loading product details...
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
        <div className="rounded-2xl bg-white p-8">
          <p>Unable to load product details.</p>
          <button onClick={onClose} className="mt-4 underline">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        className="relative grid max-h-[90vh] w-full max-w-3xl gap-8 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:grid-cols-2 md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-5 top-5 rounded-full bg-[#F5F1F4] p-2 text-[#8B6F8E]"
        >
          <X size={20} />
        </button>

        <div className="flex items-center justify-center rounded-2xl bg-[#F5F1F4] p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-72 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B7795A]">
            {product.category}
          </p>

          <h2
            id="product-title"
            className="mt-3 text-2xl font-bold text-[#29252B]"
          >
            {product.title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#817681]">
            {product.description}
          </p>

          <div className="mt-5 flex items-center gap-2 text-[#B7795A]">
            <Star size={17} fill="currentColor" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-sm text-[#A49AA4]">/ 5</span>
          </div>

          <p className="mt-5 text-3xl font-bold text-[#8B6F8E]">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={() => onToggleFavorite(product)}
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#29252B] px-5 py-3 font-semibold text-white transition hover:bg-[#8B6F8E]"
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
