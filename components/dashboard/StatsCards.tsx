async function getStats() {
  const res = await fetch(
    "http://localhost:3000/api/stats",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function StatsCards() {
  const stats = await getStats();

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Reports
        </h3>

        <p className="text-3xl font-bold">
          {stats.reports}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Watchlist
        </h3>

        <p className="text-3xl font-bold">
          {stats.watchlists}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Users
        </h3>

        <p className="text-3xl font-bold">
          {stats.users}
        </p>
      </div>
    </div>
  );
}