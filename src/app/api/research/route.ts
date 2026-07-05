import { NextRequest, NextResponse } from "next/server";
import { analyzeCompany } from "@/lib/research-agent";

export async function POST(request: NextRequest) {
  try {
    const { companyName } = await request.json();
    if (typeof companyName !== "string" || !companyName.trim()) {
      return NextResponse.json({ error: "A company name is required." }, { status: 400 });
    }

    const analysis = await analyzeCompany(companyName);
    return NextResponse.json(analysis);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Research failed." },
      { status: 500 },
    );
  }
}
