export default function DashboardSkeleton() {
  return (
    <div className="animate-pulse">

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[1,2,3].map((i)=>(
          <div
            key={i}
            className="h-36 rounded-2xl bg-zinc-900"
          />
        ))}
      </div>

      <div className="h-80 rounded-3xl bg-zinc-900 mb-8"></div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="h-96 rounded-3xl bg-zinc-900"></div>
        <div className="h-96 rounded-3xl bg-zinc-900"></div>
      </div>

    </div>
  );
}