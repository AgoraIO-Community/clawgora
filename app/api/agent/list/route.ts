import { NextRequest, NextResponse } from "next/server";
import { listAgents } from "@/app/lib/agoraAgent";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const channel = searchParams.get("channel") || undefined;
    const state = searchParams.get("state") || undefined;

    const result = await listAgents({ channel, state });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error listing agents:", error);
    return NextResponse.json(
      {
        error: "Failed to list agents",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
