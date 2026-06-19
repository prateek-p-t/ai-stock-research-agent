import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full -left-32 top-32" />

      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full right-0 top-0" />

      <div className="relative">

        <div className="mb-6 border border-zinc-700 rounded-full px-4 py-2 text-zinc-400 inline-block">
          AI Powered Investment Research
        </div>

        <h1 className="text-7xl md:text-8xl font-bold leading-tight max-w-6xl">
          Research Stocks
          <br />
          With AI
        </h1>

        <p className="text-xl text-zinc-400 max-w-3xl mt-8 mx-auto">
          Generate AI reports, monitor stocks,
          build watchlists and make smarter decisions.
        </p>

        <div className="flex gap-6 justify-center mt-12">

          <Link
            href="/register"
            className="bg-blue-600 px-8 py-4 rounded-xl hover:bg-blue-700 transition"
          >
            Start Free
          </Link>

          <Link
            href="/login"
            className="border border-zinc-700 px-8 py-4 rounded-xl"
          >
            Login
          </Link>

        </div>

      </div>

    </section>
  );
}