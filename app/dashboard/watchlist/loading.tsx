export default function Loading() {
  return (
    <main className="p-8 animate-pulse">

      <div className="h-12 w-80 bg-zinc-800 rounded mb-8"></div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[1,2,3].map((i)=>(
          <div
            key={i}
            className="h-32 bg-zinc-900 rounded-2xl"
          />
        ))}
      </div>

      <div className="h-60 bg-zinc-900 rounded-3xl mb-8"></div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="h-80 bg-zinc-900 rounded-3xl"></div>

        <div className="h-80 bg-zinc-900 rounded-3xl"></div>
      </div>

    </main>
  );
}