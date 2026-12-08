
import { Heart, Star, ArrowUpRight } from "lucide-react";

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#EAE4E8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B6F8E]/10">
      <div className="relative flex h-56 items-center justify-center bg-[#F5F1F4] p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        <button
          type="button"
          onClick={() => onToggleFavorite(product)}
          aria-label={
            isFavorite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          aria-pressed={isFavorite}
          className={`absolute right-4 top-4 rounded-full p-3 shadow-sm transition ${
            isFavorite
              ? "bg-[#8B6F8E] text-white"
              : "bg-white text-[#8B6F8E] hover:bg-[#8B6F8E] hover:text-white"
          }`}
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-[#8B6F8E] shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="min-h-12 font-semibold leading-6 text-[#29252B] line-clamp-2">
            {product.title}
          </h3>

          <div className="mt-2 flex items-center gap-1 text-sm text-[#B7795A]">
            <Star size={15} fill="currentColor" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-[#A49AA4]">/ 5</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#F0EAF0] pt-4">
          <span className="text-xl font-bold text-[#8B6F8E]">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="flex items-center gap-2 rounded-xl bg-[#29252B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8B6F8E]"
          >
            Details
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
