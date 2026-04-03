import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { eventName, appSlug, page, label, value } = body;

    if (!eventName) {
      return NextResponse.json(
        { error: "eventName is required" },
        { status: 400 },
      );
    }

    // 尝试获取客户端 IP
    const forwardedFor = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const ip = forwardedFor?.split(",")[0]?.trim() || realIp || null;

    // 获取 user-agent
    const userAgent = req.headers.get("user-agent");

    const log = await prisma.eventLog.create({
      data: {
        eventName,
        appSlug: appSlug || null,
        page: page || null,
        label: label || null,
        value: value ? String(value) : null,
        ip,
        userAgent,
      },
    });

    return NextResponse.json({
      success: true,
      id: log.id,
    });
  } catch (error) {
    console.error("TRACK_API_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to save event log" },
      { status: 500 },
    );
  }
}
