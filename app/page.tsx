import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-6xl font-bold">
        AI Stock Research Agent
      </h1>

      <p className="text-xl text-gray-400">
        AI-powered stock analysis platform
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-blue-500 px-6 py-3 rounded"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="bg-green-500 px-6 py-3 rounded"
        >
          Register
        </Link>

        <Link
          href="/dashboard"
          className="bg-purple-500 px-6 py-3 rounded"
        >
          Dashboard
        </Link>
      </div>
    </main>
  );
}