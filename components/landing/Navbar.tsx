import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../../src/lib/auth";

export default async function Navbar() {

  const session = await getServerSession(authOptions);

  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-zinc-800">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between">

        <h1 className="text-2xl font-bold">
          AI Stock Agent
        </h1>

        <div className="flex gap-4">

          {session ? (
            <Link
              href="/dashboard"
              className="bg-blue-600 px-5 py-2 rounded-xl"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="border border-zinc-700 px-5 py-2 rounded-xl"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="bg-blue-600 px-5 py-2 rounded-xl"
              >
                Get Started
              </Link>
            </>
          )}

        </div>

      </div>

    </header>
  );
}