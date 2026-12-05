"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, ExternalLink, Eye, EyeOff } from "lucide-react";

export interface ArticleAdminRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  isPublished: boolean;
  publishedAt: string;
}

export interface MediaAdminRow {
  id: string;
  title: string;
  mediaType: string;
  description: string | null;
  url: string;
  thumbnail: string | null;
  createdAt: string;
}

interface Props {
  articles: ArticleAdminRow[];
  mediaItems: MediaAdminRow[];
  onNotify: (tone: "success" | "danger", text: string) => void;
  onRefresh: () => Promise<void>;
}

export default function AdminContentTab({
  articles,
  mediaItems,
  onNotify,
  onRefresh,
}: Props) {
  const [newArticle, setNewArticle] = useState({
    title: "",
    category: "BERITA_PPID",
    excerpt: "",
    content: "",
    coverImage: "/images/service-desk.jpg",
    isPublished: true,
  });

  const [newMedia, setNewMedia] = useState({
    title: "",
    mediaType: "FOTO",
    description: "",
    url: "/images/service-desk.jpg",
    thumbnail: "/images/service-desk.jpg",
  });

  async function handleCreateArticle(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newArticle),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal mempublikasikan berita/agenda.");
      return;
    }
    onNotify("success", `Berita "${data.article.title}" berhasil dipublikasikan ke portal.`);
    setNewArticle({
      title: "",
      category: "BERITA_PPID",
      excerpt: "",
      content: "",
      coverImage: "/images/service-desk.jpg",
      isPublished: true,
    });
    await onRefresh();
  }

  async function handleTogglePublish(art: ArticleAdminRow) {
    const res = await fetch(`/api/admin/articles/${art.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !art.isPublished }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal mengubah status publikasi berita.");
      return;
    }
    onNotify(
      "success",
      `Status berita "${art.title}" diubah menjadi ${!art.isPublished ? "Tayang Publik" : "Draft Internal"}.`
    );
    await onRefresh();
  }

  async function handleDeleteArticle(art: ArticleAdminRow) {
    const res = await fetch(`/api/admin/articles/${art.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      onNotify("danger", data.error || "Gagal menghapus berita.");
      return;
    }
    onNotify("success", `Berita "${art.title}" berhasil dihapus.`);
    await onRefresh();
  }

  async function handleCreateMedia(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMedia),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal menambah item Lensa PPID.");
      return;
    }
    onNotify("success", `Item Lensa "${data.item.title}" berhasil ditambahkan ke Beranda.`);
    setNewMedia({
      title: "",
      mediaType: "FOTO",
      description: "",
      url: "/images/service-desk.jpg",
      thumbnail: "/images/service-desk.jpg",
    });
    await onRefresh();
  }

  async function handleDeleteMedia(item: MediaAdminRow) {
    const res = await fetch(`/api/admin/media/${item.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      onNotify("danger", data.error || "Gagal menghapus media.");
      return;
    }
    onNotify("success", `Item media "${item.title}" berhasil dihapus.`);
    await onRefresh();
  }

  return (
    <div>
      <div className="section-header" style={{ marginBottom: "1.25rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>
            CMS Berita, Agenda &amp; Galeri Lensa PPID / BISINDO
          </h1>
          <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
            Kelola publikasi berita kegiatan PPID Bapenda, agenda pemutakhiran DIP, serta dokumentasi foto/video/BISINDO secara mandiri.
          </p>
        </div>
        <Link href="/berita" target="_blank" className="btn btn-outline btn-sm">
          <ExternalLink size={14} /> Lihat Halaman Berita
        </Link>
      </div>

      {/* Form Tambah Berita / Agenda */}
      <form onSubmit={handleCreateArticle} className="card" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.05rem", marginBottom: "0.85rem" }}>
          Publikasikan Berita / Agenda Kegiatan Baru
        </h2>
        <div className="form-grid" style={{ marginBottom: "1rem" }}>
          <div className="form-field full">
            <label className="form-label">Judul Berita / Agenda (min. 8 karakter) *</label>
            <input
              required
              minLength={8}
              className="form-input"
              placeholder="Contoh: Bapenda Kutai Barat Gelar Sosialisasi Pemutakhiran DIP Semester I 2027"
              value={newArticle.title}
              onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Kategori Publikasi *</label>
            <select
              className="form-select"
              value={newArticle.category}
              onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
            >
              <option value="BERITA_PPID">Berita PPID</option>
              <option value="BERITA_BAPENDA">Berita Bapenda</option>
              <option value="AGENDA">Agenda Kegiatan</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Gambar Sampul (Path Lokal / URL)</label>
            <input
              className="form-input"
              value={newArticle.coverImage}
              onChange={(e) => setNewArticle({ ...newArticle, coverImage: e.target.value })}
              placeholder="/images/service-desk.jpg"
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Ringkasan Singkat / Excerpt (min. 15 karakter) *</label>
            <textarea
              required
              minLength={15}
              rows={2}
              className="form-textarea"
              value={newArticle.excerpt}
              onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Isi Berita Lengkap (min. 30 karakter) *</label>
            <textarea
              required
              minLength={30}
              rows={4}
              className="form-textarea"
              value={newArticle.content}
              onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={15} /> Publikasikan Berita / Agenda
        </button>
      </form>

      {/* Tabel Berita */}
      <div className="table-wrap" style={{ marginBottom: "2rem" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Kategori</th>
              <th>Judul &amp; Ringkasan</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((art) => (
              <tr key={art.id}>
                <td style={{ whiteSpace: "nowrap", fontSize: "0.8rem" }}>
                  {new Date(art.publishedAt).toLocaleDateString("id-ID")}
                </td>
                <td>
                  <span className="badge badge-brand">{art.category.replace("_", " ")}</span>
                </td>
                <td>
                  <div style={{ fontWeight: 700 }}>{art.title}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>
                    {art.excerpt.slice(0, 120)}
                    {art.excerpt.length > 120 ? "..." : ""}
                  </div>
                </td>
                <td>
                  <span className={`badge ${art.isPublished ? "badge-success" : "badge-neutral"}`}>
                    {art.isPublished ? "Tayang" : "Draft"}
                  </span>
                </td>
                <td style={{ whiteSpace: "nowrap" }}>
                  <div style={{ display: "flex", gap: "0.35rem" }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => handleTogglePublish(art)}
                      title={art.isPublished ? "Sembunyikan ke Draft" : "Tayangkan Publik"}
                    >
                      {art.isPublished ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ color: "var(--danger-700)", borderColor: "var(--danger-700)" }}
                      onClick={() => handleDeleteArticle(art)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CMS Galeri Lensa PPID & BISINDO */}
      <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem" }}>
        Manajemen Galeri Lensa PPID &amp; Konten BISINDO ({mediaItems.length} item)
      </h2>
      <form onSubmit={handleCreateMedia} className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="form-grid" style={{ marginBottom: "1rem" }}>
          <div className="form-field">
            <label className="form-label">Judul Dokumentasi / Video BISINDO *</label>
            <input
              required
              minLength={5}
              className="form-input"
              value={newMedia.title}
              onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Jenis Media *</label>
            <select
              className="form-select"
              value={newMedia.mediaType}
              onChange={(e) => setNewMedia({ ...newMedia, mediaType: e.target.value })}
            >
              <option value="FOTO">Foto Kegiatan</option>
              <option value="VIDEO">Video Dokumentasi</option>
              <option value="BISINDO">Layanan BISINDO (Disabilitas)</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">URL / Path Media Tujuan *</label>
            <input
              required
              className="form-input"
              placeholder="/images/service-desk.jpg atau https://youtube.com/..."
              value={newMedia.url}
              onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Thumbnail Gambar</label>
            <input
              className="form-input"
              value={newMedia.thumbnail}
              onChange={(e) => setNewMedia({ ...newMedia, thumbnail: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Deskripsi Singkat</label>
            <input
              className="form-input"
              value={newMedia.description}
              onChange={(e) => setNewMedia({ ...newMedia, description: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={14} /> Tambah ke Lensa PPID
        </button>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Jenis</th>
              <th>Judul &amp; Deskripsi</th>
              <th>Tautan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mediaItems.map((m) => (
              <tr key={m.id}>
                <td>
                  <span className="badge badge-gold">{m.mediaType}</span>
                </td>
                <td>
                  <div style={{ fontWeight: 700 }}>{m.title}</div>
                  {m.description && (
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>
                      {m.description}
                    </div>
                  )}
                </td>
                <td style={{ fontSize: "0.78rem" }}>{m.url}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ color: "var(--danger-700)", borderColor: "var(--danger-700)" }}
                    onClick={() => handleDeleteMedia(m)}
                  >
                    <Trash2 size={13} /> Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
