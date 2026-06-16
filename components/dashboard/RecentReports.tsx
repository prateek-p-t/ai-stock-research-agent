import { prisma } from "../../src/lib/db/prisma";

export default async function RecentReports() {
  const reports = await prisma.report.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 5,
  });

  return (
    <div className="border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        Recent Reports
      </h2>

      <div className="space-y-3">
        {reports.map((report) => (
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