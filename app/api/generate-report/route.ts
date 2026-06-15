import { prisma } from "../../../src/lib/db/prisma";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const symbol = body.symbol;

    const response = await ai.models.generateContent({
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

   const savedReport = await prisma.report.create({
  data: {
    symbol,
    summary: response.text || "",
    userId: "cmqfjie2k0006l30o0dflpdji",
  },
});

return Response.json(savedReport);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}