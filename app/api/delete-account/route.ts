import { prisma } from "../../../src/lib/db/prisma";
import { authOptions } from "../../../src/lib/auth";
import { getServerSession } from "next-auth";

export async function DELETE() {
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

    await prisma.report.deleteMany({
      where: {
        userId: user.id,
      },
    });

    await prisma.watchlist.deleteMany({
      where: {
        userId: user.id,
      },
    });

    await prisma.user.delete({
      where: {
        id: user.id,
      },
    });

    return Response.json({
      success: true,
    });

  } catch (error) {

    console.error(error);

    return Response.json(
      {
        error: "Failed to delete account",
      },
      {
        status: 500,
      }
    );
  }
}