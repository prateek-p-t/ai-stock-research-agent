import { prisma } from "../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";

export async function GET() {
  try {
    const session =
      await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          email: session.user.email,
        },
      });

    if (!user) {
      return Response.json(
        {
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const reports =
      await prisma.report.count({
        where: {
          userId: user.id,
        },
      });

    const watchlists =
      await prisma.watchlist.count({
        where: {
          userId: user.id,
        },
      });

    return Response.json({
      reports,
      watchlists,
    });
  } catch (error) {
    console.error(
      "STATS ERROR:",
      error
    );

    return Response.json(
      {
        error:
          "Failed to fetch stats",
      },
      {
        status: 500,
      }
    );
  }
}