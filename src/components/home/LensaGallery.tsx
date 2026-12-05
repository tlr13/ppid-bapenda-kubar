"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MediaItemProps {
  id: string;
  title: string;
  mediaType: string;
  description: string | null;
  url: string;
  thumbnail: string | null;
}

export default function LensaGallery({ items }: { items: MediaItemProps[] }) {
  const [filter, setFilter] = useState<"ALL" | "BISINDO" | "FOTO" | "VIDEO">("ALL");

  const visible =
    filter === "ALL" ? items : items.filter((i) => i.mediaType === filter);

  return (
    <div>
      <div className="tabs-row">
        {[
          { key: "ALL", label: `Semua (${items.length})` },
          {
            key: "BISINDO",
            label: `Layanan BISINDO (${items.filter((i) => i.mediaType === "BISINDO").length})`,
          },
          {
            key: "FOTO",
            label: `Foto (${items.filter((i) => i.mediaType === "FOTO").length})`,
          },
          {
            key: "VIDEO",
            label: `Video (${items.filter((i) => i.mediaType === "VIDEO").length})`,
          },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`tab-btn ${filter === t.key ? "active" : ""}`}
            onClick={() => setFilter(t.key as typeof filter)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {visible.map((m) => (
          <article key={m.id} className="article-card">
            <div className="article-thumb-wrap">
              <span
                className={`badge article-thumb-badge ${
                  m.mediaType === "BISINDO"
                    ? "badge-gold"
                    : m.mediaType === "VIDEO"
                      ? "badge-info"
                      : "badge-brand"
                }`}
              >
                {m.mediaType === "BISINDO"
                  ? "Layanan Bahasa Isyarat (BISINDO)"
                  : m.mediaType}
              </span>
              <img
                src={m.thumbnail || "/images/service-desk.jpg"}
                alt={m.title}
                className="article-thumb"
              />
            </div>
            <div className="article-body">
              <h3 className="article-title">{m.title}</h3>
              <p className="article-excerpt">{m.description}</p>
              <Link href={m.url} className="shortcut-cta">
                Buka Selengkapnya <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
