
import { Heart, Star, ArrowUpRight } from "lucide-react";

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E8DED1] bg-[#FFFDF9] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#542D35]/10">
      <div className="relative flex h-56 items-center justify-center bg-[#F0E7DC] p-6">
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
              ? "bg-[#542D35] text-white"
              : "bg-[#FFFDF9] text-[#542D35] hover:bg-[#542D35] hover:text-white"
          }`}
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-[#FFFDF9] px-3 py-1 text-xs font-semibold capitalize text-[#8C633D] shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="min-h-12 font-semibold leading-6 text-[#29231F] line-clamp-2">
            {product.title}
          </h3>

          <div className="mt-2 flex items-center gap-1 text-sm text-[#B58A52]">
            <Star size={15} fill="currentColor" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-[#A99C90]">/ 5</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#EEE5DB] pt-4">
          <span className="text-xl font-bold text-[#542D35]">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="flex items-center gap-2 rounded-xl bg-[#542D35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#754653]"
          >
            Details
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
