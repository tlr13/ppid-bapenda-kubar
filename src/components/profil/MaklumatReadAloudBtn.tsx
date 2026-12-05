"use client";

import React, { useState } from "react";
import { Volume2, Square } from "lucide-react";

export default function MaklumatReadAloudBtn({ text }: { text: string }) {
  const [playing, setPlaying] = useState(false);

  function toggle() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "id-ID";
    utter.rate = 0.95;
    utter.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utter);
  }

  return (
    <button type="button" className="btn btn-outline btn-sm" onClick={toggle}>
      {playing ? <Square size={15} /> : <Volume2 size={15} />}
      <span>
        {playing
          ? "Hentikan Pembacaan"
          : "Dengarkan Maklumat (Audio Disabilitas)"}
      </span>
    </button>
  );
}
