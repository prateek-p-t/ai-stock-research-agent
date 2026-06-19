export default function Loading() {
  return (
    <div className="animate-pulse p-8">

      <div className="h-12 bg-zinc-800 rounded w-72 mb-8"></div>

      <div className="space-y-8">
        {[1,2,3].map((i)=>(
          <div
            key={i}
            className="border border-zinc-800 rounded-2xl p-8"
          >
            <div className="h-8 bg-zinc-800 rounded w-32 mb-6"></div>

            <div className="space-y-4">
              <div className="h-4 bg-zinc-900 rounded"></div>
              <div className="h-4 bg-zinc-900 rounded"></div>
              <div className="h-4 bg-zinc-900 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}