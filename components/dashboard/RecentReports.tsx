import { prisma } from "../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../src/lib/auth";

import Link from "next/link";
import DeleteReportButton from "../DeleteReportButton";

export default async function RecentReports() {
  const session =
    await getServerSession(authOptions);

  if (!session?.user?.email) {
    return null;
  }

  const user =
    await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

  if (!user) {
    return null;
  }

  const reports =
    await prisma.report.findMany({
      where: {
        userId: user.id,
      },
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

      {reports.length === 0 ? (
        <p>No reports generated yet.</p>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="border-b pb-4"
            >
              <div className="font-bold">
                {report.symbol}
              </div>

              <div className="text-sm text-gray-400">
                {new Date(
                  report.createdAt
                ).toLocaleString()}
              </div>

              <p className="mt-2 text-sm">
                {report.summary
                  .replace(/#/g, "")
                  .slice(0, 150)}
                ...
              </p>

              <div className="flex gap-4 mt-3">
                <Link
                  href={`/dashboard/reports/${report.id}`}
                  className="text-blue-500"
                >
                  View Report
                </Link>

                <DeleteReportButton
                  id={report.id}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}