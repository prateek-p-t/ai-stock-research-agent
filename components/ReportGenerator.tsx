"use client";

import { useState } from "react";

export default function ReportGenerator() {
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateReport() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/generate-report",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            symbol,
          }),
        }
      );

      const data = await response.json();

      alert(
        `Report Generated for ${data.symbol}`
      );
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

      <input
        value={symbol}
        onChange={(e) =>
          setSymbol(e.target.value)
        }
        placeholder="TSLA"
        className="border px-3 py-2 text-black"
      />

      <button
        onClick={generateReport}
        className="bg-blue-500 px-4 py-2 ml-2 rounded"
      >
        {loading
          ? "Generating..."
          : "Generate"}
      </button>
    </div>
  );
}