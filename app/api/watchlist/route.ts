import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  try {
    const watchlist =
      await prisma.watchlist.findMany({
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

    const user =
      await prisma.user.findFirst();

    if (!user) {
      return Response.json(
        {
          error: "No user found",
        },
        {
          status: 404,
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