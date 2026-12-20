"use client";
import { useState } from "react";

// «Comprar carpeta»: pide el email (Mercado Pago lo exige), crea la orden en /api/carpeta/comprar y manda a pagar.
export default function ComprarCarpeta({ className = "" }) {
  const [email, setEmail] = useState("");
  const [novedades, setNovedades] = useState(false);
  const [estado, setEstado] = useState({ tipo: "listo" });
  const comprar = async (e) => {
    e.preventDefault(); setEstado({ tipo: "cargando" });
    try {
      const r = await fetch("/api/carpeta/comprar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, novedades }) });
      const d = await r.json();
      if (d.url) { window.location.href = d.url; return; }
      setEstado({ tipo: "error", texto: d.error });
    } catch { setEstado({ tipo: "error" }); }
  };
  return (
    <form onSubmit={comprar} className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu email" aria-label="Tu email"
        className="min-w-0 flex-1 rounded-2xl border border-white/25 bg-white/10 px-4 py-3.5 text-paper placeholder:text-paper/50 focus:border-sol focus:outline-none" />
      <button type="submit" disabled={estado.tipo === "cargando"} className={className}>{estado.tipo === "cargando" ? "Abriendo Mercado Pago…" : "Comprar carpeta"}</button>
      <label className="flex items-center gap-2 text-[14px] text-paper/75 sm:basis-full"><input type="checkbox" checked={novedades} onChange={(e) => setNovedades(e.target.checked)} className="h-4 w-4 accent-[#F5C543]" />Quiero recibir novedades de Operon (opcional)</label>
      <p className="text-[13px] text-paper/55 sm:basis-full">Te mandamos el link de descarga a este mail.</p>
      {estado.tipo === "error" && <p className="text-[14px] text-sol sm:basis-full">{estado.texto || "No pudimos abrir el pago. Probá de nuevo o escribinos por WhatsApp."}</p>}
    </form>
  );
}
