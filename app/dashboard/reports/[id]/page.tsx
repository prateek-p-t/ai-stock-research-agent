import { prisma } from "../../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../src/lib/auth";
import { redirect } from "next/navigation";
import ReactMarkdown from "react-markdown";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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

  const { id } = await params;

  const report =
    await prisma.report.findUnique({
      where: {
        id,
      },
    });

  if (!report) {
    return (
      <div className="p-8">
        Report not found
      </div>
    );
  }

  // Ownership check
  if (report.userId !== user.id) {
    return (
      <div className="p-8">
        Access denied
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="border rounded-lg p-8">
        <h1 className="text-4xl font-bold mb-6">
          {report.symbol}
        </h1>

        <div className="text-gray-400 mb-6">
          {new Date(
            report.createdAt
          ).toLocaleString()}
        </div>

        <div className="prose prose-invert max-w-none">
          <ReactMarkdown>
            {report.summary}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}