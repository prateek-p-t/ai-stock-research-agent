import { prisma } from "../../../src/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../src/lib/auth";

export async function GET() {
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

  return Response.json(user);
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const user = await prisma.user.update({
      where: {
        email: session.user.email,
      },
      data: {
        name: body.name,
        theme: body.theme,
        accent: body.accent,
        currency: body.currency,
        chartType: body.chartType,
      },
    });

    return Response.json(user);

  } catch {

    return Response.json(
      {
        error: "Update failed"
      },
      {
        status: 500
      }
    );
  }
}