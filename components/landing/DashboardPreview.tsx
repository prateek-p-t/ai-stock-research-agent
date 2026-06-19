export default function DashboardPreview() {
  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-6">
          Powerful Dashboard
        </h2>

        <p className="text-zinc-400 text-center mb-16 text-xl">
          Everything you need to research stocks with AI.
        </p>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 shadow-2xl">

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <p className="text-zinc-400">Reports</p>
              <h3 className="text-4xl font-bold mt-3">24</h3>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <p className="text-zinc-400">Watchlist</p>
              <h3 className="text-4xl font-bold mt-3">8</h3>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <p className="text-zinc-400">Stocks Tracked</p>
              <h3 className="text-4xl font-bold mt-3">52</h3>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <p className="text-zinc-400">Accuracy</p>
              <h3 className="text-4xl font-bold mt-3 text-green-500">
                94%
              </h3>
            </div>

          </div>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Chart */}
            <div className="lg:col-span-2 rounded-3xl border border-zinc-800 p-8 bg-black">

              <div className="flex justify-between mb-8">
                <h3 className="text-2xl font-bold">
                  Portfolio Performance
                </h3>

                <span className="text-green-500 font-bold">
                  +12.8%
                </span>
              </div>

              <div className="h-64 flex items-end gap-4">

                <div className="bg-blue-500 rounded-t-xl w-full h-20"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-32"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-28"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-40"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-52"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-44"></div>
                <div className="bg-blue-500 rounded-t-xl w-full h-60"></div>

              </div>

            </div>

            {/* Watchlist */}
            <div className="rounded-3xl border border-zinc-800 p-8 bg-black">

              <h3 className="text-2xl font-bold mb-8">
                Watchlist
              </h3>

              <div className="space-y-5">

                <div className="flex justify-between">
                  <div>
                    <p className="font-bold">AAPL</p>
                    <p className="text-zinc-400 text-sm">
                      Apple
                    </p>
                  </div>

                  <p className="text-green-500">
                    +2.6%
                  </p>
                </div>

                <div className="flex justify-between">
                  <div>
                    <p className="font-bold">MSFT</p>
                    <p className="text-zinc-400 text-sm">
                      Microsoft
                    </p>
                  </div>

                  <p className="text-green-500">
                    +1.8%
                  </p>
                </div>

                <div className="flex justify-between">
                  <div>
                    <p className="font-bold">NVDA</p>
                    <p className="text-zinc-400 text-sm">
                      Nvidia
                    </p>
                  </div>

                  <p className="text-green-500">
                    +5.2%
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* AI Reports */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <h3 className="font-bold text-xl mb-3">
                AAPL Report
              </h3>

              <p className="text-zinc-400">
                Strong fundamentals with long-term growth potential.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <h3 className="font-bold text-xl mb-3">
                NVDA Report
              </h3>

              <p className="text-zinc-400">
                AI leadership and data center growth remain strong.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 p-6 bg-black">
              <h3 className="font-bold text-xl mb-3">
                MSFT Report
              </h3>

              <p className="text-zinc-400">
                Cloud dominance and AI expansion support future growth.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}