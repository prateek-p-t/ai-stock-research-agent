import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  const start = Date.now();

  await prisma.$queryRaw`SELECT 1`;

  const end = Date.now();

  return Response.json({
    ms: end - start,
  });
}