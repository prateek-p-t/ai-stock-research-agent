"use client";

import { useState } from "react";

export default function StockSearch() {
  const [symbol, setSymbol] = useState("");
  const [stock, setStock] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function searchStock() {
    try {
      if (!symbol.trim()) return;

      setLoading(true);

      const response = await fetch(
        `/api/stock/${symbol.toUpperCase()}`
      );

      const data = await response.json();

      setStock(data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch stock");
    } finally {
      setLoading(false);
    }
  }

  async function addToWatchlist() {
    try {
      const response = await fetch(
        "/api/watchlist",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            symbol: stock.symbol,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.error ||
            "Failed to add to watchlist"
        );
        return;
      }

      alert("Added to watchlist");
    } catch (error) {
      console.error(error);
      alert("Failed to add to watchlist");
    }
  }

  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        Stock Search
      </h2>

      <div className="flex gap-2 mb-6">
        <input
          value={symbol}
          onChange={(e) =>
            setSymbol(e.target.value)
          }
          placeholder="AAPL"
          className="border px-3 py-2 text-black rounded"
        />

        <button
          onClick={searchStock}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          {loading
            ? "Searching..."
            : "Search"}
        </button>
      </div>

      {stock?.error && (
        <p className="text-red-500">
          {stock.error}
        </p>
      )}

      {stock && !stock.error && (
        <div className="space-y-2">
          <h3 className="text-xl font-bold">
            {stock.companyName}
          </h3>

          <p>
            Symbol: {stock.symbol}
          </p>

          <p>
            Industry: {stock.industry}
          </p>

          <p>
            Sector: {stock.sector}
          </p>

          <p>
            Country: {stock.country}
          </p>

          <p>
            Market Cap:{" "}
            {Number(
              stock.marketCap
            ).toLocaleString()}
          </p>

          <button
            onClick={addToWatchlist}
            className="bg-green-600 px-4 py-2 rounded mt-4"
          >
            Add To Watchlist
          </button>
        </div>
      )}
    </div>
  );
}