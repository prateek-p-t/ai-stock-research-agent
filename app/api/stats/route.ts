import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  const reports = await prisma.report.count();
  const watchlists = await prisma.watchlist.count();
  const users = await prisma.user.count();

  return Response.json({
    reports,
    watchlists,
    users,
  });
}