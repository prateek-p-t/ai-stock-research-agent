async function getWatchlist() {
  const res = await fetch(
    "http://localhost:3000/api/watchlist",
    { cache: "no-store" }
  );

  return res.json();
}

export default async function WatchlistWidget() {
  const stocks = await getWatchlist();

  return (
    <div className="border rounded-lg p-6 h-full">
      <h2 className="text-2xl font-bold mb-4">
        Watchlist
      </h2>

      <div className="space-y-2">
        {stocks.map((stock:{
    id: string; 
    symbol: string;
        }) => (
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