"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  Accessibility,
  Volume2,
  Square,
  ZoomIn,
  ZoomOut,
  Contrast,
  Eye,
  Type,
  RotateCcw,
  X,
} from "lucide-react";

interface A11yState {
  scale: "100" | "90" | "112" | "125";
  grayscale: boolean;
  contrast: "normal" | "high" | "negative";
  readableFont: boolean;
}

const DEFAULT_STATE: A11yState = {
  scale: "100",
  grayscale: false,
  contrast: "normal",
  readableFont: false,
};

const STORAGE_KEY = "ppid_bapenda_a11y";

let cachedRaw: string | null = null;
let cachedState: A11yState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function subscribeA11y(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getA11ySnapshot(): A11yState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    cachedState = raw
      ? ({ ...DEFAULT_STATE, ...JSON.parse(raw) } as A11yState)
      : DEFAULT_STATE;
    return cachedState;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerA11ySnapshot(): A11yState {
  return DEFAULT_STATE;
}

function applyA11yToDom(state: A11yState) {
  const html = document.documentElement;
  if (state.scale === "100") html.removeAttribute("data-a11y-scale");
  else html.setAttribute("data-a11y-scale", state.scale);

  if (state.grayscale) html.setAttribute("data-a11y-grayscale", "true");
  else html.removeAttribute("data-a11y-grayscale");

  if (state.contrast === "normal") html.removeAttribute("data-a11y-contrast");
  else html.setAttribute("data-a11y-contrast", state.contrast);

  if (state.readableFont) html.setAttribute("data-a11y-font", "readable");
  else html.removeAttribute("data-a11y-font");
}

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const state = useSyncExternalStore(
    subscribeA11y,
    getA11ySnapshot,
    getServerA11ySnapshot
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    applyA11yToDom(state);
  }, [state]);

  function updateState(next: A11yState) {
    applyA11yToDom(next);
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedState = next;
    } catch {
      cachedState = next;
    }
    listeners.forEach((listener) => listener());
  }

  function handleZoomIn() {
    const order: A11yState["scale"][] = ["90", "100", "112", "125"];
    const idx = order.indexOf(state.scale);
    const next = order[Math.min(order.length - 1, idx + 1)];
    updateState({ ...state, scale: next });
  }

  function handleZoomOut() {
    const order: A11yState["scale"][] = ["90", "100", "112", "125"];
    const idx = order.indexOf(state.scale);
    const next = order[Math.max(0, idx - 1)];
    updateState({ ...state, scale: next });
  }

  function toggleSpeech() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Browser Anda belum mendukung fitur pembaca suara (Text-to-Speech).");
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const selection = window.getSelection()?.toString().trim();
    const mainEl = document.getElementById("main-content");
    const rawText = selection || mainEl?.innerText || document.body.innerText;
    const textToRead = rawText.replace(/\s+/g, " ").slice(0, 1400);

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(textToRead);
    utter.lang = "id-ID";
    utter.rate = 0.96;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  function resetAll() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    updateState(DEFAULT_STATE);
  }

  return (
    <>
      <button
        type="button"
        className="a11y-fab"
        aria-label="Buka Alat Aksesibilitas Disabilitas"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Accessibility size={18} aria-hidden="true" />
        <span>Aksesibilitas</span>
      </button>

      {open && (
        <aside
          className="a11y-panel"
          role="dialog"
          aria-label="Alat Aksesibilitas Disabilitas PPID"
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>
                Alat Aksesibilitas (Disabilitas)
              </div>
              <div style={{ fontSize: "0.74rem", color: "var(--ink-500)" }}>
                Pasal 24 PerKI No. 1/2021 • SOP-08 &amp; SOP-09
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup panel aksesibilitas"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "var(--ink-600)",
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div className="a11y-grid">
            <button
              type="button"
              className={`a11y-opt-btn ${speaking ? "active" : ""}`}
              onClick={toggleSpeech}
            >
              {speaking ? <Square size={15} /> : <Volume2 size={15} />}
              <span>{speaking ? "Hentikan Suara" : "Bacakan (TTS)"}</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.scale === "112" || state.scale === "125" ? "active" : ""}`}
              onClick={handleZoomIn}
            >
              <ZoomIn size={15} />
              <span>Perbesar ({state.scale}%)</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.scale === "90" ? "active" : ""}`}
              onClick={handleZoomOut}
            >
              <ZoomOut size={15} />
              <span>Perkecil Teks</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.grayscale ? "active" : ""}`}
              onClick={() => updateState({ ...state, grayscale: !state.grayscale })}
            >
              <Eye size={15} />
              <span>Grayscale</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.contrast === "high" ? "active" : ""}`}
              onClick={() =>
                updateState({
                  ...state,
                  contrast: state.contrast === "high" ? "normal" : "high",
                })
              }
            >
              <Contrast size={15} />
              <span>Kontras Tinggi</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.contrast === "negative" ? "active" : ""}`}
              onClick={() =>
                updateState({
                  ...state,
                  contrast: state.contrast === "negative" ? "normal" : "negative",
                })
              }
            >
              <Contrast size={15} />
              <span>Mode Negatif</span>
            </button>

            <button
              type="button"
              className={`a11y-opt-btn ${state.readableFont ? "active" : ""}`}
              onClick={() =>
                updateState({ ...state, readableFont: !state.readableFont })
              }
            >
              <Type size={15} />
              <span>Font Ramah Baca</span>
            </button>

            <button type="button" className="a11y-opt-btn" onClick={resetAll}>
              <RotateCcw size={15} />
              <span>Reset Pengaturan</span>
            </button>
          </div>
          <p
            style={{
              marginTop: "0.7rem",
              fontSize: "0.72rem",
              color: "var(--ink-500)",
            }}
          >
            Tip: Blok teks tertentu sebelum menekan <strong>Bacakan (TTS)</strong>{" "}
            untuk mendengarkan bagian tersebut dalam Bahasa Indonesia.
          </p>
        </aside>
      )}
    </>
  );
}
