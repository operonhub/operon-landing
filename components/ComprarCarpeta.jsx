"use client";
import { useState } from "react";

// Botón «Comprar carpeta»: pide el link de pago a /api/carpeta/comprar y manda a Mercado Pago.
export default function ComprarCarpeta({ className = "" }) {
  const [estado, setEstado] = useState("listo");
  const comprar = async () => {
    setEstado("cargando");
    try {
      const r = await fetch("/api/carpeta/comprar", { method: "POST" });
      const d = await r.json();
      if (d.url) { window.location.href = d.url; return; }
      setEstado("error");
    } catch { setEstado("error"); }
  };
  return (
    <div>
      <button onClick={comprar} disabled={estado === "cargando"} className={className}>
        {estado === "cargando" ? "Abriendo Mercado Pago…" : "Comprar carpeta"}
      </button>
      {estado === "error" && <p className="mt-2 text-[14px] text-sol">No pudimos abrir el pago. Probá de nuevo o escribinos por WhatsApp.</p>}
    </div>
  );
}
