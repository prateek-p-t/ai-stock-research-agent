import { prisma } from "../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";
import { redirect } from "next/navigation";
import DeleteWatchlistButton from "../../../components/DeleteWatchlistButton";
import AddWatchlist from "../../../components/AddWatchlist";

export default async function WatchlistPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });

  if (!user) {
    redirect("/login");
  }

  const stocks = await prisma.watchlist.findMany({
    where: {
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="max-w-5xl">

      <h1 className="text-5xl font-bold mb-8">
        Watchlist
      </h1>

      <AddWatchlist />

      {stocks.length === 0 ? (
        <div className="border border-zinc-800 rounded-2xl p-10 text-zinc-400">
          No stocks added yet.
        </div>
      ) : (
        <div className="space-y-4 mt-8">

          {stocks.map((stock) => (
            <div
              key={stock.id}
              className="border border-zinc-800 rounded-2xl p-6 flex justify-between items-center"
            >
              <div>
                <div className="text-2xl font-bold">
                  {stock.symbol}
                </div>

                <div className="text-zinc-400 text-sm">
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