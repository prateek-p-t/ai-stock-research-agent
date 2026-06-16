import { prisma } from "../../src/lib/db/prisma";

export default async function StatsCards() {
  const reports = await prisma.report.count();
  const watchlists = await prisma.watchlist.count();
  const users = await prisma.user.count();

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">Reports</h3>
        <p className="text-3xl font-bold">
          {reports}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">Watchlist</h3>
        <p className="text-3xl font-bold">
          {watchlists}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">Stocks Tracked</h3>
        <p className="text-3xl font-bold">
          {watchlists}
        </p>
      </div>
    </div>
  );
}