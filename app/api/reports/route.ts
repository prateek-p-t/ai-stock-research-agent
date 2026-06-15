import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  const reports = await prisma.report.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return Response.json(reports);
}