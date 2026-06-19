
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold">
          Settings
        </h1>

        <p className="text-zinc-400 mt-3">
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile */}
      <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">
        <h2 className="text-2xl font-bold mb-6">
          👤 Profile
        </h2>

        <div className="space-y-5">

          <div>
            <div className="text-zinc-400 mb-1">
              Name
            </div>

            <div className="text-xl">
              {session?.user?.name}
            </div>
          </div>

          <div>
            <div className="text-zinc-400 mb-1">
              Email
            </div>

            <div className="text-xl">
              {session?.user?.email}
            </div>
          </div>

        </div>
      </div>

      {/* Security */}
      <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">
        <h2 className="text-2xl font-bold mb-6">
          🔒 Security
        </h2>

        <div className="space-y-4">

          <button
            className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Change Password
          </button>

          <p className="text-zinc-400">
            Password management will be available soon.
          </p>

        </div>
      </div>

      {/* Preferences */}
      <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">
        <h2 className="text-2xl font-bold mb-6">
          ⚙️ Preferences
        </h2>

        <div className="space-y-4 text-zinc-300">

          <div>
            Theme: Dark Mode 🌙
          </div>

          <div>
            Notifications: Enabled 🔔
          </div>

          <div>
            AI Reports: Gemini 2.5 Flash 🤖
          </div>

        </div>

      </div>

      {/* Stats */}
      <div className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950">
        <h2 className="text-2xl font-bold mb-6">
          📊 Account Stats
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="border border-zinc-800 rounded-xl p-6">
            <div className="text-zinc-400">
              Plan
            </div>

            <div className="text-2xl font-bold mt-2">
              Free
            </div>
          </div>

          <div className="border border-zinc-800 rounded-xl p-6">
            <div className="text-zinc-400">
              AI Model
            </div>

            <div className="text-2xl font-bold mt-2">
              Gemini
            </div>
          </div>

          <div className="border border-zinc-800 rounded-xl p-6">
            <div className="text-zinc-400">
              Version
            </div>

            <div className="text-2xl font-bold mt-2">
              v1.0
            </div>
          </div>

        </div>
      </div>

      {/* About */}
      <div className="border border-blue-900 rounded-2xl p-8 bg-blue-950/20">

        <h2 className="text-2xl font-bold mb-4">
          🚀 AI Stock Research Agent
        </h2>

        <p className="text-zinc-400">
          Built using Next.js, Prisma, PostgreSQL,
          Gemini AI, and NextAuth.
        </p>

      </div>

    </div>
  );
}
