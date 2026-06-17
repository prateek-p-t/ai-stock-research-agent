import { prisma } from "../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";
import { checkRateLimit } from "../../../src/lib/check-rate-limit";

export async function GET(request: Request) {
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

    const rateLimitResponse =
      await checkRateLimit(request);

    if (rateLimitResponse) {
      return rateLimitResponse;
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

    const watchlist =
      await prisma.watchlist.findMany({
        where: {
          userId: user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    return Response.json(watchlist);
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Failed to fetch watchlist",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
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

    const body = await request.json();

    const symbol = body.symbol
      ?.toUpperCase()
      ?.trim();

    if (
      !symbol ||
      !/^[A-Z]{1,10}$/.test(symbol)
    ) {
      return Response.json(
        {
          error: "Invalid symbol",
        },
        {
          status: 400,
        }
      );
    }

    const existing =
      await prisma.watchlist.findFirst({
        where: {
          userId: user.id,
          symbol,
        },
      });

    if (existing) {
      return Response.json(
        {
          error:
            "Already in watchlist",
        },
        {
          status: 409,
        }
      );
    }

    const watchlist =
      await prisma.watchlist.create({
        data: {
          symbol,
          userId: user.id,
        },
      });

    return Response.json(
      watchlist
    );
  } catch (error) {
    console.error(
      "WATCHLIST ERROR:",
      error
    );

    return Response.json(
      {
        error:
          "Failed to create watchlist item",
      },
      {
        status: 500,
      }
    );
  }
}