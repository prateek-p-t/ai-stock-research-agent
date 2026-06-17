"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-gray-800 p-6">
        <h2 className="text-2xl font-bold mb-8">
          AI Stock Agent
        </h2>

        <nav className="space-y-4">
          <Link
            href="/dashboard"
            className="block hover:text-blue-400"
          >
            📊 Dashboard
          </Link>

          <Link
            href="/dashboard/watchlist"
            className="block hover:text-blue-400"
          >
            ⭐ Watchlist
          </Link>

          <Link
            href="/dashboard/reports"
            className="block hover:text-blue-400"
          >
            📄 Reports
          </Link>
        </nav>

        <div className="mt-10 border-t pt-6">
          <div className="text-sm text-gray-400 mb-4">
            {session?.user?.name}
          </div>

          <div className="text-xs text-gray-500 mb-4">
            {session?.user?.email}
          </div>

          <button
            onClick={() =>
              signOut({
                callbackUrl: "/login",
              })
            }
            className="bg-red-500 px-4 py-2 rounded w-full"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}