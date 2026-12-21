import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const SAFE_FILENAME = /^[a-f0-9]{16,64}\.(jpg|jpeg|png|webp)$/i;

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;
  if (!file || !SAFE_FILENAME.test(file)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const resolved = path.resolve(UPLOADS_DIR, file);
  const root = path.resolve(UPLOADS_DIR);
  if (!resolved.startsWith(`${root}${path.sep}`)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (!fs.existsSync(resolved)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const buf = fs.readFileSync(resolved);
    const ext = path.extname(file).toLowerCase();
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": MIME_BY_EXT[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Error reading media", { status: 500 });
  }
}
