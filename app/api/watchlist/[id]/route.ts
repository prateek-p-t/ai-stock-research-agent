import { prisma } from "../../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../src/lib/auth";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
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

    const { id } = await params;

    const item =
      await prisma.watchlist.findUnique({
        where: {
          id,
        },
      });

    if (!item) {
      return Response.json(
        {
          error: "Not found",
        },
        {
          status: 404,
        }
      );
    }

    if (item.userId !== user.id) {
      return Response.json(
        {
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    await prisma.watchlist.delete({
      where: {
        id,
      },
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "DELETE WATCHLIST ERROR:",
      error
    );

    return Response.json(
      {
        error:
          "Failed to delete item",
      },
      {
        status: 500,
      }
    );
  }
}