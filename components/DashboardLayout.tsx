
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../src/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <div className="flex min-h-screen bg-black text-white">

      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-800 p-8">

        <h1 className="text-4xl font-bold mb-12">
          AI Stock Agent
        </h1>

        <nav className="space-y-3">

          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
          >
            <span>📊</span>
            Dashboard
          </Link>

          <Link
            href="/dashboard/watchlist"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
          >
            <span>⭐</span>
            Watchlist
          </Link>

          <Link
            href="/dashboard/reports"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
          >
            <span>📄</span>
            Reports
          </Link>

          <Link
            href="/dashboard/market"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
          >
            <span>📈</span>
            Market
          </Link>

          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition"
          >
            <span>⚙️</span>
            Settings
          </Link>

        </nav>

        <div className="mt-20 border-t border-zinc-800 pt-8">

          <div className="font-semibold text-lg">
            {session?.user?.name}
          </div>

          <div className="text-zinc-400 mt-2">
            {session?.user?.email}
          </div>

          <div className="mt-6">
            <Link
              href="/api/auth/signout"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-3 text-sm transition hover:bg-zinc-800"
            >
              Sign out
            </Link>
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}
