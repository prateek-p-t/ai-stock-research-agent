import { prisma } from "../../../src/lib/db/prisma";
import { authOptions } from "../../../src/lib/auth";
import { getServerSession } from "next-auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (!user) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const reportsCount =
      await prisma.report.count({
        where: {
          userId: user.id,
        },
      });

    const watchlistCount =
      await prisma.watchlist.count({
        where: {
          userId: user.id,
        },
      });

    return Response.json({
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      reportsCount,
      watchlistCount,
      plan: "Free",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Failed",
      },
      {
        status: 500,
      }
    );
  }
}