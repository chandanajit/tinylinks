import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/links/:code
export async function GET(_req, { params }) {
  const link = await prisma.link.findUnique({ where: { code: params.code } });

  if (!link) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(link);
}

// DELETE /api/links/:code
export async function DELETE(_req, { params }) {
  const link = await prisma.link.findUnique({ where: { code: params.code } });

  if (!link) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.link.delete({ where: { code: params.code } });

  return NextResponse.json({ ok: true });
}
