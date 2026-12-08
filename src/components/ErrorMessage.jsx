
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-10 text-center">
      <AlertCircle className="mx-auto text-red-500" size={32} />

      <h3 className="mt-4 text-lg font-bold text-[#29252B]">
        Something went wrong
      </h3>

      <p className="mt-2 text-sm text-[#817681]">
        {message || "We couldn't load the products."}
      </p>

      <button
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#29252B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8B6F8E]"
      >
        <RefreshCw size={16} />
        Try again
      </button>
    </div>
  );
}
