"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b p-4 flex justify-between items-center">
      <div className="flex gap-6">
        <Link href="/dashboard">
          Dashboard
        </Link>

        <Link href="/dashboard/watchlist">
          Watchlist
        </Link>

        <Link href="/dashboard/reports">
          Reports
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <span>
          {session?.user?.name}
        </span>

        <button
          className="bg-red-500 px-4 py-2 rounded"
          onClick={() =>
            signOut({
              callbackUrl: "/login",
            })
          }
        >
          Logout
        </button>
      </div>
    </nav>
  );
}