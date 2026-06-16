import { prisma } from "../../../../src/lib/db/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.watchlist.delete({
    where: {
      id,
    },
  });

  return Response.json({
    success: true,
  });
}