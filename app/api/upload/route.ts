import { createClient } from "@supabase/supabase-js";
import { mkdir, writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024;
const MAX_FILES = 12;

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function sniff(buf: Buffer): string | null {
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.length > 8 && buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return "image/png";
  if (buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    return "image/webp";
  }
  if (buf.length > 6 && (buf.toString("ascii", 0, 6) === "GIF87a" || buf.toString("ascii", 0, 6) === "GIF89a")) {
    return "image/gif";
  }
  return null;
}

async function saveLocal(name: string, buf: Buffer) {
  const dir = path.join(process.cwd(), "data", "guest-uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), buf);
  return `/api/uploads/${name}`;
}

async function saveSupabase(name: string, buf: Buffer, mime: string) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_BUCKET || "wedding-photos";
  if (!url || !key) {
    throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.storage.from(bucket).upload(name, buf, {
    contentType: mime,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  const { data } = supabase.storage.from(bucket).getPublicUrl(name);
  return data.publicUrl;
}

export async function POST(request: Request) {
  const form = await request.formData();
  const files = form.getAll("files").filter((f): f is File => f instanceof File);
  if (!files.length) {
    return NextResponse.json({ error: "Choose at least one photo." }, { status: 400 });
  }
  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: `You can upload ${MAX_FILES} photos at a time.` }, { status: 400 });
  }

  const driver = (process.env.UPLOAD_DRIVER || "local").toLowerCase();
  const urls: string[] = [];

  try {
    for (const file of files) {
      if (file.size > MAX_BYTES) {
        return NextResponse.json({ error: `${file.name} is larger than 8 MB.` }, { status: 400 });
      }
      const buf = Buffer.from(await file.arrayBuffer());
      const mime = sniff(buf);
      if (!mime) {
        return NextResponse.json(
          { error: "Please upload JPG, PNG, WEBP, or GIF photos." },
          { status: 400 },
        );
      }
      const name = `${crypto.randomUUID()}.${EXT[mime]}`;
      const url = driver === "supabase" ? await saveSupabase(name, buf, mime) : await saveLocal(name, buf);
      urls.push(url);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({ urls, driver });
}
