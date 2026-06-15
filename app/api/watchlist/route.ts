import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  const watchlist = await prisma.watchlist.findMany();

  return Response.json(watchlist);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

 const watchlist = await prisma.watchlist.create({
  data: {
    symbol: body.symbol,
    userId: body.userId,
  },
});

    return Response.json(watchlist);
  } catch (error) {
  console.error("WATCHLIST ERROR:", error);

  return Response.json(
    {
      error: "Failed to create watchlist item",
      details: String(error),
    },
    { status: 500 }
  );
}
}