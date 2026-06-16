import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error: "Forbidden",
    },
    {
      status: 403,
    }
  );
}