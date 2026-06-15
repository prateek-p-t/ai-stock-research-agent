export default function MarketOverview() {
  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        Market Overview
      </h2>

      <div className="space-y-3">
        <div>S&P 500 ↑</div>
        <div>NASDAQ ↑</div>
        <div>DOW JONES ↓</div>
      </div>
    </div>
  );
}