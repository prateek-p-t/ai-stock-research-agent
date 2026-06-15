import ReactMarkdown from "react-markdown";

async function getReports() {
  const res = await fetch("http://localhost:3000/api/reports", {
    cache: "no-store",
  });

  return res.json();
}

export default async function ReportsPage() {
  const reports = await getReports();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        AI Research Reports
      </h1>

      <div className="space-y-6">
        {reports.map((report: {
    id: string;
    symbol: string;
    summary: string;
    createdAt: string;
        }
        ) => (
          <div
            key={report.id}
            className="border rounded-lg p-6"
          >
            <h2 className="text-2xl font-bold">
              {report.symbol}
            </h2>

            <p className="text-gray-400 text-sm mb-4">
              {new Date(
                report.createdAt
              ).toLocaleString()}
            </p>

            <div className="prose prose-invert max-w-none">
  <ReactMarkdown>
    {report.summary}
  </ReactMarkdown>
</div>
          </div>
        ))}
      </div>
    </div>
  );
}