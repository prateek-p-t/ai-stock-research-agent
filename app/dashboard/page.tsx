export const dynamic = "force-dynamic";

import { getServerSession } from "next-auth";
import { authOptions } from "../../src/lib/auth";
import { redirect } from "next/navigation";

import StatsCards from "../../components/dashboard/StatsCards";
import WatchlistWidget from "../../components/dashboard/WatchlistWidget";
import RecentReports from "../../components/dashboard/RecentReports";
import ReportGenerator from "../../components/ReportGenerator";
import MarketOverview from "../../components/dashboard/MarketOverview";
import StockSearch from "../../components/StockSearch";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="p-8">
      <div className="mb-8">
        <h1 className="text-5xl font-bold">
          AI Stock Research Agent
        </h1>

        <p className="text-gray-400 mt-2">
          AI-powered stock research platform
        </p>

        <p className="mt-2 text-sm text-blue-400">
          Welcome, {session.user?.name}
        </p>
      </div>

      <StatsCards />

      <div className="my-8">
        <StockSearch />
      </div>

      <div className="my-8">
        <ReportGenerator />
      </div>

      <div className="grid md:grid-cols-2 gap-6 my-8">
        <WatchlistWidget />
        <MarketOverview />
      </div>

      <RecentReports />
    </main>
  );
}