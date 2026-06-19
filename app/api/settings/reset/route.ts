import { prisma } from "../../../../src/lib/db/prisma";
import { authOptions } from "../../../../src/lib/auth";
import { getServerSession } from "next-auth";

export async function PUT() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await prisma.user.update({
      where: {
        email: session.user.email,
      },
      data: {
        theme: "dark",
        accent: "blue",
        currency: "USD",
        chartType: "Candlestick",
      },
    });

    return Response.json({
      success: true,
    });
  } catch {
    return Response.json(
      { error: "Failed to reset settings" },
      { status: 500 }
    );
  }
}