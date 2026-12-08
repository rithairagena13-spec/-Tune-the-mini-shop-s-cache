
export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-[#E8DED1] bg-[#FFFDF9]"
        >
          <div className="h-56 bg-[#F0E7DC]" />

          <div className="space-y-4 p-5">
            <div className="h-5 w-3/4 rounded bg-[#E8DED1]" />
            <div className="h-4 w-1/3 rounded bg-[#F0E7DC]" />

            <div className="flex items-center justify-between border-t border-[#EEE5DB] pt-4">
              <div className="h-6 w-20 rounded bg-[#E8DED1]" />
              <div className="h-10 w-24 rounded-xl bg-[#F0E7DC]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

