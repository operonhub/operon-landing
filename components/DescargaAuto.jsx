"use client";
import { useEffect } from "react";

// Arranca la descarga sola al entrar (y deja el botón por si el navegador la bloquea).
export default function DescargaAuto({ href }) {
  useEffect(() => { const t = setTimeout(() => { window.location.href = href; }, 900); return () => clearTimeout(t); }, [href]);
  return <a href={href} className="mt-6 inline-flex rounded-2xl bg-sol px-5 py-3.5 font-medium text-ink">Descargar de nuevo</a>;
}
