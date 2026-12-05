import { NextRequest, NextResponse } from "next/server";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { readStoredFile } from "@/lib/storage";

/**
 * Brankas berkas privat (KTP/Akta pemohon, Surat Kuasa, jawaban personal).
 * Dilindungi sesuai UU PDP No. 27/2022 & DIK Bapenda — WAJIB sesi petugas PPID terautentikasi.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json(
      {
        error:
          "Akses ditolak (401). Berkas identitas & arsip privat dilindungi UU PDP dan hanya dapat diakses petugas PPID berwenang.",
      },
      { status: 401 }
    );
  }

  const { path: segments } = await context.params;
  const relPath = segments.join("/");
  const stored = await readStoredFile("private", relPath);
  if (!stored) {
    return NextResponse.json(
      { error: "Berkas privat tidak ditemukan." },
      { status: 404 }
    );
  }

  await recordAuditLog({
    userId: session!.userId,
    action: "ACCESS_PRIVATE_FILE",
    entity: "STORAGE_PRIVATE",
    entityId: relPath,
  });

  return new NextResponse(new Uint8Array(stored.buffer), {
    status: 200,
    headers: {
      "Content-Type": stored.mime,
      "Content-Disposition": `inline; filename="${stored.fileName}"`,
      "Cache-Control": "no-store, private",
    },
  });
}
