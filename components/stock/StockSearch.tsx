"use client";

import { useState } from "react";
import StockCard from "./StockCard";

type StockData = {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
};

export default function StockSearch() {
  const [symbol, setSymbol] = useState("");
  const [stock, setStock] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `/api/stock-search?symbol=${symbol}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch stock data");
      }

      const data: StockData = await res.json();

      setStock(data);
    } catch (err) {
      console.error(err);
      setStock(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-3 mb-5">
        <input
          type="text"
          placeholder="TSLA"
          value={symbol}
          onChange={(e) =>
            setSymbol(e.target.value.toUpperCase())
          }
          className="border px-4 py-2 rounded w-80 bg-gray-900 text-white"
        />

        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {loading && (
        <p>Loading stock data...</p>
      )}

      {stock && (
        <StockCard
          symbol={stock.symbol}
          price={stock.price.toString()}
          change={stock.change.toString()}
          changePercent={stock.changePercent.toString()}
        />
      )}
    </>
  );
}