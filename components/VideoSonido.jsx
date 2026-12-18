"use client";
import { useRef, useState } from "react";

// Video de ejemplo: arranca solo y en silencio (los navegadores no dejan otra cosa). Con el botón se activa el sonido
// desde el principio; los demás videos de la página se silencian.
export default function VideoSonido({ src, poster, etiqueta, className = "", redondeo = "rounded-2xl" }) {
  const ref = useRef(null);
  const [sonido, setSonido] = useState(false);

  function alternar() {
    const v = ref.current;
    if (!v) return;
    if (sonido) { v.muted = true; setSonido(false); return; }
    document.querySelectorAll("video[data-ejemplo]").forEach((o) => { if (o !== v) { o.muted = true; o.dispatchEvent(new Event("silenciado")); } });
    v.muted = false; v.currentTime = 0; v.play().catch(() => {}); setSonido(true);
  }

  return (
    <div className={`relative overflow-hidden bg-ink ${redondeo} ${className}`}>
      <video ref={ref} data-ejemplo src={src} poster={poster} autoPlay muted loop playsInline preload="metadata"
        onVolumeChange={(e) => setSonido(!e.currentTarget.muted)} className="h-full w-full object-cover" />
      <button type="button" onClick={alternar} aria-label={sonido ? "Silenciar" : "Activar sonido"}
        className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur hover:bg-black/80">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          {sonido ? <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></> : <><path d="m23 9-6 6" /><path d="m17 9 6 6" /></>}
        </svg>
        {sonido ? "Con sonido" : "Activar sonido"}
      </button>
      {etiqueta && <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2.5 py-1 text-[12px] font-medium text-white">{etiqueta}</span>}
    </div>
  );
}
