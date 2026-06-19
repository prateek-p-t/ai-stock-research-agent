
export default function MarketPage() {
  const gainers = [
    {
      symbol: "NVDA",
      company: "NVIDIA",
      change: "+4.8%",
    },
    {
      symbol: "AAPL",
      company: "Apple",
      change: "+2.6%",
    },
    {
      symbol: "MSFT",
      company: "Microsoft",
      change: "+1.9%",
    },
  ];

  const losers = [
    {
      symbol: "TSLA",
      company: "Tesla",
      change: "-3.2%",
    },
    {
      symbol: "META",
      company: "Meta",
      change: "-1.8%",
    },
    {
      symbol: "NFLX",
      company: "Netflix",
      change: "-1.2%",
    },
  ];

  return (
    <div className="space-y-10">

      <div>
        <h1 className="text-5xl font-bold">
          Market Overview
        </h1>

        <p className="text-zinc-400 mt-3">
          Track major indices and market movers.
        </p>
      </div>

      {/* Indices */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950">
          <div className="text-zinc-400">
            S&P 500
          </div>

          <div className="text-4xl font-bold mt-4">
            6,021
          </div>

          <div className="text-green-500 mt-2">
            +0.92%
          </div>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950">
          <div className="text-zinc-400">
            NASDAQ
          </div>

          <div className="text-4xl font-bold mt-4">
            19,654
          </div>

          <div className="text-green-500 mt-2">
            +1.31%
          </div>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950">
          <div className="text-zinc-400">
            DOW JONES
          </div>

          <div className="text-4xl font-bold mt-4">
            43,820
          </div>

          <div className="text-red-500 mt-2">
            -0.21%
          </div>
        </div>

      </div>

      {/* Top Gainers and Losers */}
      <div className="grid lg:grid-cols-2 gap-8">

        <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">

          <h2 className="text-2xl font-bold mb-8">
            🚀 Top Gainers
          </h2>

          <div className="space-y-6">

            {gainers.map((stock) => (
              <div
                key={stock.symbol}
                className="flex justify-between items-center border-b border-zinc-800 pb-4"
              >
                <div>
                  <div className="font-bold text-xl">
                    {stock.symbol}
                  </div>

                  <div className="text-zinc-400">
                    {stock.company}
                  </div>
                </div>

                <div className="text-green-500 text-xl font-semibold">
                  {stock.change}
                </div>
              </div>
            ))}

          </div>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">

          <h2 className="text-2xl font-bold mb-8">
            📉 Top Losers
          </h2>

          <div className="space-y-6">

            {losers.map((stock) => (
              <div
                key={stock.symbol}
                className="flex justify-between items-center border-b border-zinc-800 pb-4"
              >
                <div>
                  <div className="font-bold text-xl">
                    {stock.symbol}
                  </div>

                  <div className="text-zinc-400">
                    {stock.company}
                  </div>
                </div>

                <div className="text-red-500 text-xl font-semibold">
                  {stock.change}
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Upcoming Feature */}
      <div className="border border-blue-900 rounded-2xl p-8 bg-blue-950/20">

        <h2 className="text-2xl font-bold mb-4">
          🤖 AI Market Intelligence
        </h2>

        <p className="text-zinc-400">
          Coming soon: Live news sentiment, earnings summaries,
          buy/hold/sell recommendations, and multi-agent market analysis.
        </p>

      </div>

    </div>
  );
}
