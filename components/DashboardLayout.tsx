export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-gray-800 p-4">
        <h2 className="text-xl font-bold mb-6">
          AI Stock Agent
        </h2>

        <nav className="space-y-3">
          <div>📈 Search Stock</div>
          <div>⭐ Watchlist</div>
          <div>📄 Reports</div>
          <div>⚙️ Settings</div>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}