import { prisma } from "../../../src/lib/db/prisma";

export async function GET() {
  try {
    const count = await prisma.user.count();

    return Response.json({
      success: true,
      count,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}