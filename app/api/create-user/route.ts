import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  const user = await (prisma as any).user.create({
    data: {
      email: "test@example.com",
      name: "Test User",
    },
  });

  return Response.json(user);
}