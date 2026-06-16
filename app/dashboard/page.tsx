export const dynamic = "force-dynamic";

import StatsCards from "../../components/dashboard/StatsCards";
import WatchlistWidget from "../../components/dashboard/WatchlistWidget";
import RecentReports from "../../components/dashboard/RecentReports";
import ReportGenerator from "../../components/ReportGenerator";
import MarketOverview from "../../components/dashboard/MarketOverview";
import StockSearch from "../../components/StockSearch";

export default function Dashboard() {
  return (
    <main className="p-8">
      <div className="mb-8">
        <h1 className="text-5xl font-bold">
          AI Stock Research Agent
        </h1>

        <p className="text-gray-400 mt-2">
          AI-powered stock research platform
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