import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const BUNDLED_STORAGE_ROOT = path.resolve(process.cwd(), "storage");
const WRITABLE_STORAGE_ROOT = process.env.STORAGE_DIR
  ? path.resolve(process.env.STORAGE_DIR)
  : process.env.VERCEL === "1"
    ? path.resolve("/tmp", "ppid-storage")
    : BUNDLED_STORAGE_ROOT;

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export type StorageScope = "public" | "private";

/** Validasi magic bytes file upload untuk mencegah unggahan skrip berbahaya */
export function detectAllowedFileExtension(
  buffer: Buffer,
  originalName: string
): { ext: string; mime: string } | null {
  if (buffer.length < 4) return null;

  // PDF: %PDF
  if (
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46
  ) {
    return { ext: ".pdf", mime: "application/pdf" };
  }

  // PNG: 89 50 4E 47
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { ext: ".png", mime: "image/png" };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: ".jpg", mime: "image/jpeg" };
  }

  // CSV / JSON open data (for public DIP interoperability SOP 05)
  const lower = originalName.toLowerCase();
  if (lower.endsWith(".csv")) {
    const sample = buffer.subarray(0, 512).toString("utf8");
    if (!sample.includes("\0") && !/<script/i.test(sample)) {
      return { ext: ".csv", mime: "text/csv; charset=utf-8" };
    }
  }
  if (lower.endsWith(".json")) {
    try {
      JSON.parse(buffer.toString("utf8"));
      return { ext: ".json", mime: "application/json; charset=utf-8" };
    } catch {
      return null;
    }
  }

  return null;
}

function resolveUnderRoot(
  root: string,
  scope: StorageScope,
  relativePath: string
): string | null {
  const base = path.join(root, scope);
  const cleaned = relativePath.replace(/^\/+/, "");
  const resolved = path.resolve(base, cleaned);
  if (!resolved.startsWith(base + path.sep) && resolved !== base) {
    return null; // Path traversal blocked
  }
  return resolved;
}

export function resolveSafePath(
  scope: StorageScope,
  relativePath: string
): string | null {
  return resolveUnderRoot(WRITABLE_STORAGE_ROOT, scope, relativePath);
}

function getSupabaseStorageConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET;
  if (!url || !key || !bucket) return null;
  return { url, key, bucket };
}

export async function saveUploadedFile(params: {
  file: File;
  scope: StorageScope;
  folder: string;
  allowOpenData?: boolean;
}): Promise<{ relativePath: string; size: number; mime: string }> {
  const { file, scope, folder, allowOpenData = false } = params;
  if (file.size === 0) {
    throw new Error("Berkas yang diunggah kosong.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Ukuran berkas melebihi batas maksimal 10 MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const detected = detectAllowedFileExtension(buffer, file.name);
  if (!detected) {
    throw new Error(
      "Format berkas tidak diizinkan. Gunakan PDF, JPG, atau PNG yang valid."
    );
  }
  if (!allowOpenData && (detected.ext === ".csv" || detected.ext === ".json")) {
    throw new Error(
      "Untuk lampiran identitas/dokumen layanan gunakan format PDF, JPG, atau PNG."
    );
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "");
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${
    detected.ext
  }`;
  const relativePath = path.posix.join(safeFolder, uniqueName);
  const absPath = resolveUnderRoot(WRITABLE_STORAGE_ROOT, scope, relativePath);
  if (!absPath) {
    throw new Error("Lokasi penyimpanan tidak valid.");
  }

  const sb = getSupabaseStorageConfig();
  if (sb) {
    const objectKey = `${scope}/${relativePath}`;
    const res = await fetch(
      `${sb.url}/storage/v1/object/${encodeURIComponent(sb.bucket)}/${objectKey}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sb.key}`,
          apikey: sb.key,
          "Content-Type": detected.mime,
          "x-upsert": "true",
        },
        body: new Uint8Array(buffer),
      }
    );
    if (!res.ok) {
      throw new Error("Gagal menyimpan berkas ke cloud object storage.");
    }
  } else {
    await fs.mkdir(path.dirname(absPath), { recursive: true });
    await fs.writeFile(absPath, buffer);
  }

  return {
    relativePath,
    size: buffer.length,
    mime: detected.mime,
  };
}

export async function readStoredFile(
  scope: StorageScope,
  relativePath: string
): Promise<{ buffer: Buffer; mime: string; fileName: string } | null> {
  const mimeMap: Record<string, string> = {
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".csv": "text/csv; charset=utf-8",
    ".json": "application/json; charset=utf-8",
  };

  // Pastikan path aman dari traversal sebelum membaca lokal maupun cloud
  const safeCheck = resolveUnderRoot(WRITABLE_STORAGE_ROOT, scope, relativePath);
  if (!safeCheck) return null;

  const cleaned = relativePath.replace(/^\/+/, "");
  const ext = path.extname(cleaned).toLowerCase();
  const mime = mimeMap[ext] || "application/octet-stream";
  const fileName = path.basename(cleaned);

  // 1. Jika Supabase Storage aktif, cek objek cloud terlebih dahulu
  const sb = getSupabaseStorageConfig();
  if (sb) {
    try {
      const objectKey = `${scope}/${cleaned}`;
      const res = await fetch(
        `${sb.url}/storage/v1/object/${encodeURIComponent(sb.bucket)}/${objectKey}`,
        {
          headers: {
            Authorization: `Bearer ${sb.key}`,
            apikey: sb.key,
          },
        }
      );
      if (res.ok) {
        const ab = await res.arrayBuffer();
        return { buffer: Buffer.from(ab), mime, fileName };
      }
    } catch {
      // lanjut fallback ke bundled storage/public
    }
  }

  // 2. Cek penyimpanan lokal (writable lalu bundled storage/public)
  const candidateRoots =
    WRITABLE_STORAGE_ROOT === BUNDLED_STORAGE_ROOT
      ? [BUNDLED_STORAGE_ROOT]
      : [WRITABLE_STORAGE_ROOT, BUNDLED_STORAGE_ROOT];

  for (const root of candidateRoots) {
    const absPath = resolveUnderRoot(root, scope, cleaned);
    if (!absPath) return null;
    try {
      const buffer = await fs.readFile(/* turbopackIgnore: true */ absPath);
      return {
        buffer,
        mime,
        fileName: path.basename(absPath),
      };
    } catch {
      // try next root (e.g., pre-bundled storage/public on Vercel)
    }
  }
  return null;
}
