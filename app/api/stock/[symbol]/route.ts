import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ symbol: string }> }
) {
  try {
    const { symbol } = await params;

    const cleanSymbol = symbol
      .toUpperCase()
      .trim()
      .replace(/[^A-Z]/g, "");

    const response = await fetch(
      `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${cleanSymbol}&apikey=${process.env.ALPHA_VANTAGE_API_KEY}`
    );

    const data = await response.json();

    if (!data.Symbol) {
      return NextResponse.json(
        { error: "Stock not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      symbol: data.Symbol,
      companyName: data.Name,
      industry: data.Industry,
      sector: data.Sector,
      description: data.Description,
      marketCap: data.MarketCapitalization,
      country: data.Country,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch stock" },
      { status: 500 }
    );
  }
}