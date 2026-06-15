import ReportGenerator from "../../components/ReportGenerator";
import StatsCards from "../../components/dashboard/StatsCards";
import RecentReports from "../../components/dashboard/RecentReports";
import WatchlistWidget from "../../components/dashboard/WatchlistWidget";
import MarketOverview from "../../components/dashboard/MarketOverview";

export default function Dashboard() {
  return (
    <main className="p-8">
      <div className="mb-8">
        <h1 className="text-5xl font-bold">
          AI Stock Research Agent
        </h1>

        <p className="text-gray-400 mt-2">
          AI-powered stock analysis and
          research platform
        </p>
      </div>

      <StatsCards />

      <div className="mb-8">
        <ReportGenerator />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <WatchlistWidget />
        <MarketOverview />
      </div>

      <RecentReports />
    </main>
    
  );
}