export default function Loading() {
  return (
    <main className="p-8 animate-pulse">

      {/* Header */}
      <div className="mb-8">
        <div className="h-12 w-80 bg-zinc-800 rounded mb-4"></div>
        <div className="h-5 w-60 bg-zinc-900 rounded"></div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="border border-zinc-800 rounded-2xl p-6"
          >
            <div className="h-4 bg-zinc-800 rounded w-24 mb-4"></div>
            <div className="h-10 bg-zinc-700 rounded w-16"></div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="border border-zinc-800 rounded-2xl p-8 mb-8">
        <div className="h-8 bg-zinc-800 rounded w-48 mb-6"></div>

        <div className="flex gap-4">
          <div className="h-12 flex-1 bg-zinc-800 rounded-xl"></div>

          <div className="h-12 w-32 bg-zinc-700 rounded-xl"></div>
        </div>
      </div>

      {/* Widgets */}
      <div className="grid lg:grid-cols-2 gap-8">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="border border-zinc-800 rounded-2xl p-8"
          >
            <div className="h-8 bg-zinc-800 rounded w-48 mb-8"></div>

            <div className="space-y-4">
              {[1, 2, 3].map((j) => (
                <div
                  key={j}
                  className="h-16 bg-zinc-900 rounded-xl"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}