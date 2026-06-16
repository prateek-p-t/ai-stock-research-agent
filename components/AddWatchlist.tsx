"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddWatchlist() {
  const [symbol, setSymbol] = useState("");
  const router = useRouter();

  async function addStock() {
    if (!symbol) return;

    await fetch("/api/watchlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        symbol,
      }),
    });

    setSymbol("");

    router.refresh();
  }

  return (
    <div className="mb-6 flex gap-3">
      <input
        value={symbol}
        onChange={(e) =>
          setSymbol(e.target.value)
        }
        placeholder="AAPL"
        className="border px-3 py-2 rounded text-black"
      />

      <button
        onClick={addStock}
        className="bg-green-600 px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  );
}