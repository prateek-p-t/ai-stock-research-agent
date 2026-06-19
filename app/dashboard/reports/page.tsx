import { prisma } from "../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";
import { redirect } from "next/navigation";
import ReactMarkdown from "react-markdown";

export default async function ReportsPage() {
  const session =
    await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user =
    await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

  if (!user) {
    redirect("/login");
  }

  const reports =
    await prisma.report.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        AI Research Reports
      </h1>

      <div className="space-y-6">
        {reports.map((report) => (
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