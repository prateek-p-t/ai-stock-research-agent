import { prisma } from "../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../src/lib/auth";

import AddWatchlist from "../AddWatchlist";
import DeleteWatchlistButton from "../DeleteWatchlistButton";

export default async function WatchlistWidget() {
  const session =
    await getServerSession(authOptions);

  if (!session?.user?.email) {
    return null;
  }

  const user =
    await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

  if (!user) {
    return null;
  }

  const stocks =
    await prisma.watchlist.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        Watchlist
      </h2>

      <AddWatchlist />

      {stocks.length === 0 ? (
        <p>No stocks in watchlist.</p>
      ) : (
        <div className="space-y-2">
          {stocks.map((stock) => (
            <div
              key={stock.id}
              className="flex justify-between border-b pb-2"
            >
              <div>
                <div className="font-semibold">
                  {stock.symbol}
                </div>

                <div className="text-xs text-gray-400">
                  Added to watchlist
                </div>
              </div>

              <DeleteWatchlistButton
                id={stock.id}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}