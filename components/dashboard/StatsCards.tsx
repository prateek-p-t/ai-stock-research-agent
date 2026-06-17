import { prisma } from "../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../src/lib/auth";

export default async function StatsCards() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });

  if (!user) {
    return null;
  }

  const reports = await prisma.report.count({
    where: {
      userId: user.id,
    },
  });

  const watchlists = await prisma.watchlist.count({
    where: {
      userId: user.id,
    },
  });

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Reports
        </h3>

        <p className="text-3xl font-bold">
          {reports}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Watchlist
        </h3>

        <p className="text-3xl font-bold">
          {watchlists}
        </p>
      </div>

      <div className="border rounded-lg p-5">
        <h3 className="text-gray-400">
          Stocks Tracked
        </h3>

        <p className="text-3xl font-bold">
          {watchlists}
        </p>
      </div>
    </div>
  );
}