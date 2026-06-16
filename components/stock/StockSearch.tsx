"use client";

import { useState } from "react";

type Stock = {
  symbol: string;
  companyName: string;
  industry: string;
  sector: string;
  description: string;
  marketCap: string;
  country: string;
};

export default function StockSearch() {
  const [symbol, setSymbol] = useState("");
  const [stock, setStock] = useState<Stock | null>(null);
  const [loading, setLoading] = useState(false);

  async function searchStock() {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/stock/${symbol}`
      );

      const data = await response.json();

      setStock(data);
    } catch (error) {
      console.error(error);
      alert("Search failed");
    } finally {
      setLoading(false);
    }
  }

  async function addToWatchlist() {
    try {
      const userRes = await fetch("/api/users");

      const users = await userRes.json();

      const firstUser = users[0];

      await fetch("/api/watchlist", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          symbol: stock?.symbol,
          userId: firstUser.id,
        }),
      });

      alert("Added to watchlist");
      location.reload();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="border p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">
        Stock Search
      </h2>

      <div className="flex gap-2">
        <input
          value={symbol}
          onChange={(e) =>
            setSymbol(e.target.value)
          }
          placeholder="AAPL"
          className="border px-3 py-2 text-black"
        />

        <button
          onClick={searchStock}
          className="bg-green-600 px-4 py-2 rounded"
        >
          {loading
            ? "Searching..."
            : "Search"}
        </button>
      </div>

      {stock && (
        <div className="mt-6 border p-4 rounded">
          <h3 className="text-xl font-bold">
            {stock.companyName}
          </h3>

          <p>{stock.symbol}</p>
          <p>{stock.industry}</p>
          <p>{stock.country}</p>

          <button
            onClick={addToWatchlist}
            className="bg-blue-600 px-4 py-2 rounded mt-4"
          >
            Add To Watchlist
          </button>
        </div>
      )}
    </div>
  );
}