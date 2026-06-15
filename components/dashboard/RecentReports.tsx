async function getReports() {
  const res = await fetch(
    "http://localhost:3000/api/reports",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function RecentReports() {
  const reports = await getReports();

  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        Recent Reports
      </h2>

      <div className="space-y-3">
        {reports.slice(0, 5).map((report: {
    id: string;
    symbol: string;
    summary: string;
    createdAt: string;
        }) => (
          <div
            
  key={report.id}
  className="border-b pb-3"
>
  <div className="font-bold">
    {report.symbol}
  </div>

  <div className="text-sm text-gray-400">
    {new Date(
      report.createdAt
    ).toLocaleDateString()}
  </div>
</div>
        ))}
      </div>
    </div>
  );
}