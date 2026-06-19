"use client";

export default function DataDisplayCard() {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

      <h2 className="text-2xl font-bold mb-8">
        Data & Display
      </h2>

      <div className="space-y-6">

        <div>
          <label>Currency</label>

          <select className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700">

            <option>USD</option>

            <option>INR</option>

            <option>EUR</option>

          </select>

        </div>

        <div>
          <label>Chart Type</label>

          <select className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700">

            <option>Candlestick</option>

            <option>Line</option>

            <option>Area</option>

          </select>

        </div>

      </div>

    </div>
  );
}