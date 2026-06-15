import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const symbol =
      request.nextUrl.searchParams.get("symbol");

    const apiKey =
      process.env.ALPHA_VANTAGE_API_KEY;

    const response = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`
    );

    const data = await response.json();

    const quote = data["Global Quote"];

    return Response.json({
      symbol: quote["01. symbol"],
      price: quote["05. price"],
      change: quote["09. change"],
      changePercent:
        quote["10. change percent"],
    });
  } catch (error) {
    return Response.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}