import { prisma } from "../../src/lib/db/prisma";

export default async function WatchlistWidget() {
  const stocks =
    await prisma.watchlist.findMany();

  return (
    <div className="border rounded-lg p-6 h-full">
      <h2 className="text-2xl font-bold mb-4">
        Watchlist
      </h2>

      <div className="space-y-2">
        {stocks.map((stock) => (
          <div
            key={stock.id}
            className="border-b pb-2"
          >
            {stock.symbol}
          </div>
        ))}
      </div>
    </div>
  );
}