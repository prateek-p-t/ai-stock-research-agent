"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReportGenerator() {
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function generateReport() {
    if (!symbol.trim()) {
      alert("Enter a stock symbol");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/generate-report",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            symbol: symbol.toUpperCase(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to generate report"
        );
      }

      alert(
        `Report Generated for ${data.symbol}`
      );

      setSymbol("");

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to generate report");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">
        Generate AI Report
      </h2>

      <div className="flex gap-3">
        <input
          value={symbol}
          onChange={(e) =>
            setSymbol(e.target.value)
          }
          placeholder="AAPL"
          className="border px-3 py-2 rounded text-black"
        />

        <button
          disabled={loading}
          onClick={generateReport}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          {loading
            ? "Generating..."
            : "Generate"}
        </button>
      </div>
    </div>
  );
}