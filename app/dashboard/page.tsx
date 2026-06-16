import StatsCards from "../../components/dashboard/StatsCards";
import WatchlistWidget from "../../components/dashboard/WatchlistWidget";
import RecentReports from "../../components/dashboard/RecentReports";
import ReportGenerator from "../../components/ReportGenerator";
import MarketOverview from "../../components/dashboard/MarketOverview";

export default function Dashboard() {
  return (
    <main className="p-8">
      <StatsCards />
      <WatchlistWidget />
      <RecentReports />
      <ReportGenerator />
      <MarketOverview />
    </main>
  );
}