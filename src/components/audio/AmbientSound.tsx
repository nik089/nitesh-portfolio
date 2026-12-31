"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";

export default function AmbientSound() {
  const audio = useRef<HTMLAudioElement>(null);
  const dismissed = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [closed, setClosed] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player) return;
    player.volume = .2;
    const start = () => {
      if (!dismissed.current && player.paused) void player.play().catch(() => {
        // Browsers may require a gesture before audible playback.
      });
    };
    const gesture = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".ambient-control")) return;
      start();
    };
    const frame = requestAnimationFrame(() => {
      try {
        if (sessionStorage.getItem("portfolio-sound-closed") === "true") {
          dismissed.current = true;
          setClosed(true);
          return;
        }
      } catch { /* Storage can be unavailable. */ }
      start();
    });
    document.addEventListener("pointerdown", gesture);
    document.addEventListener("keydown", gesture);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", gesture);
      document.removeEventListener("keydown", gesture);
      player.pause();
    };
  }, []);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      dismissed.current = true;
      player.pause();
      return;
    }
    dismissed.current = false;
    setError(false);
    try { await player.play(); } catch { setError(true); }
  }

  function close() {
    dismissed.current = true;
    audio.current?.pause();
    setClosed(true);
    try { sessionStorage.setItem("portfolio-sound-closed", "true"); } catch { /* optional */ }
  }

  function reopen() {
    setClosed(false);
    try { sessionStorage.removeItem("portfolio-sound-closed"); } catch { /* optional */ }
  }

  return <div className="ambient-control">
    <audio ref={audio} src="/audio/portfolio-ambient.wav" loop preload="none"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setPlaying(false); setError(true); }} />
    {closed ? (
      <button type="button" onClick={reopen} aria-label="Show sound controls"><VolumeX size={17} /></button>
    ) : (
      <div className="ambient-buttons">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause ambient music" : "Play ambient music"} aria-pressed={playing}>
          {playing ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          <span>{playing ? "Sound on" : "Play sound"}</span>
        </button>
        <button type="button" onClick={close} aria-label="Close sound controls" className="ambient-close"><X size={15} /></button>
      </div>
    )}
    {error && !closed && <span className="ambient-error" role="status">Audio unavailable</span>}
  </div>;
}
