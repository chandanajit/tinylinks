import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  const links = await prisma.link.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(links);
}

export async function POST(request) {
  try {
    const { targetUrl, code: rawCode } = await request.json();
    if (!targetUrl) return NextResponse.json({ error: "URL required" }, { status: 400 });

    if (!isValidUrl(targetUrl)) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    // Generate or validate custom code
    const code = rawCode?.trim() || Math.random().toString(36).substring(2, 8);

    if (!CODE_REGEX.test(code)) {
      return NextResponse.json(
        { error: "Code must be 6–8 alphanumeric characters" },
        { status: 400 }
      );
    }

    // Check duplicate
    const exists = await prisma.link.findUnique({ where: { code } });
    if (exists) return NextResponse.json({ error: "Code exists" }, { status: 409 });

    const link = await prisma.link.create({
      data: { code, targetUrl },
    });

    return NextResponse.json(link, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
