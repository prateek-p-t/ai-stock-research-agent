import { prisma } from "../../../src/lib/db/prisma";
import { StockSchema } from "../../../src/lib/validators/stock";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = StockSchema.safeParse({
      symbol: body.symbol
        ?.toUpperCase()
        ?.trim(),
    });

    if (!parsed.success) {
      return Response.json(
        {
          error: "Invalid symbol",
        },
        {
          status: 400,
        }
      );
    }

    const symbol = parsed.data.symbol;

    const existingUser =
      await prisma.user.findFirst();

    if (!existingUser) {
      return Response.json(
        {
          error: "No user found",
        },
        {
          status: 404,
        }
      );
    }

    const existingReport =
      await prisma.report.findFirst({
        where: {
          symbol,
          userId: existingUser.id,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    if (existingReport) {
      return Response.json(
        existingReport
      );
    }

    const response =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
Generate a professional stock research report for ${symbol}.

Include:
1. Company Overview
2. Business Model
3. Strengths
4. Risks
5. Investment Outlook
6. Final Summary

Keep it concise and professional.
`,
      });

    const reportText =
      response.text?.trim();

    if (!reportText) {
      return Response.json(
        {
          error:
            "Failed to generate report",
        },
        {
          status: 500,
        }
      );
    }

    const savedReport =
      await prisma.report.create({
        data: {
          symbol,
          summary: reportText,
          userId: existingUser.id,
        },
      });

    return Response.json(
      savedReport
    );
  } catch (error) {
    console.error(
      "REPORT ERROR:",
      error
    );

    return Response.json(
      {
        error:
          "Failed to generate report",
      },
      {
        status: 500,
      }
    );
  }
}