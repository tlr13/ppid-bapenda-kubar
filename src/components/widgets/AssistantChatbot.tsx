"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MessageSquareText, Send, X, ArrowRight } from "lucide-react";
import { AGENCY_INFO, answerChatbotQuery, CHATBOT_KB } from "@/lib/constants";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function AssistantChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: `Halo! Saya **${AGENCY_INFO.chatbotName}**, asisten otomatis layanan informasi publik Bapenda Kabupaten Kutai Barat.\n\nSaya dapat membantu informasi mengenai tata cara permohonan informasi (SLA 10+7 HK), cek status tiket, pengajuan keberatan, katalog DIP & 7 DIK 2026, serta peraturan pajak daerah Kutai Barat. Silakan pilih topik di bawah atau ketik pertanyaan Anda.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  function sendQuery(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const reply = answerChatbotQuery(clean);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: clean },
      {
        id: `b-${Date.now() + 1}`,
        sender: "bot",
        text: reply.answer,
        ctaLabel: reply.ctaLabel,
        ctaHref: reply.ctaHref,
      },
    ]);
    setInput("");
  }

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        aria-label={`Buka asisten ${AGENCY_INFO.chatbotName}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageSquareText size={19} aria-hidden="true" />
        <span>{AGENCY_INFO.chatbotName}</span>
      </button>

      {open && (
        <section
          className="chat-panel"
          role="dialog"
          aria-label={AGENCY_INFO.chatbotName}
        >
          <div className="chat-header">
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.95rem" }}>
                {AGENCY_INFO.chatbotName}
              </div>
              <div style={{ fontSize: "0.73rem", color: "#cde3d6" }}>
                Asisten Otomatis • PPID Bapenda Kutai Barat
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup jendela chatbot"
              style={{
                border: "none",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              <X size={19} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`chat-bubble ${
                  m.sender === "bot" ? "chat-bubble-bot" : "chat-bubble-user"
                }`}
              >
                <div>{m.text.replaceAll("**", "")}</div>
                {m.ctaHref && m.ctaLabel && (
                  <div style={{ marginTop: "0.55rem" }}>
                    <Link
                      href={m.ctaHref}
                      onClick={() => setOpen(false)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        color: "var(--brand-700)",
                      }}
                    >
                      {m.ctaLabel} <ArrowRight size={13} />
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-quick-list">
            {CHATBOT_KB.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                className="chat-chip"
                onClick={() => sendQuery(item.topic)}
              >
                {item.topic}
              </button>
            ))}
          </div>

          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
          >
            <input
              type="text"
              className="form-input"
              placeholder="Tulis pertanyaan Anda..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Tulis pertanyaan untuk Tanya PPID Bapenda"
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              aria-label="Kirim pertanyaan"
            >
              <Send size={15} />
            </button>
          </form>

          <div
            style={{
              padding: "0.45rem 0.85rem",
              fontSize: "0.7rem",
              color: "var(--ink-500)",
              background: "var(--surface-subtle)",
              borderTop: "1px solid var(--border-light)",
            }}
          >
            Jawaban otomatis berbasis 10 SOP &amp; regulasi PPID Bapenda. Untuk
            tanggapan resmi petugas, gunakan formulir layanan atau kontak resmi.
          </div>
        </section>
      )}
    </>
  );
}
