"use client";
import { useState } from "react";

// Formulario de /videos: no guarda nada en el servidor. Arma el mensaje y abre el WhatsApp de Operon con todo escrito.
const WA = "5491172385877";
const OPCIONES = [
  "Un video con una historia",
  "Promocionar un producto",
  "Mostrar mi web o tienda online",
  "Demostración de mi producto o app",
  "Todavía no sé",
];

export default function VideosForm({ paquetes = [] }) {
  const [f, setF] = useState({ nombre: "", apellido: "", instagram: "", video: "", voz: "", paquete: "", website: "" });
  const [err, setErr] = useState({});
  const [url, setUrl] = useState("");
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: false }); };

  function enviar(e) {
    e.preventDefault();
    if (f.website) return;
    const falta = { nombre: !f.nombre.trim(), apellido: !f.apellido.trim(), instagram: !f.instagram.trim(), video: !f.video };
    if (Object.values(falta).some(Boolean)) { setErr(falta); return; }
    const ig = f.instagram.trim().replace(/^@?/, "@");
    const lineas = [
      "Hola Operon! Quiero un video para mi negocio.",
      "",
      `Nombre: ${f.nombre.trim()} ${f.apellido.trim()}`,
      `Instagram del negocio: ${ig}`,
      `Tipo de video: ${f.video}`,
    ];
    if (f.voz) lineas.push(`Voz: ${f.voz}`);
    if (f.paquete) lineas.push(`Me interesa: ${f.paquete}`);
    const u = `https://wa.me/${WA}?text=${encodeURIComponent(lineas.join("\n"))}`;
    setUrl(u);
    if (!window.__captura) window.location.href = u;
  }

  if (url) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-[0_20px_50px_rgba(20,19,15,.08)]">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#178a4c] text-3xl text-white">✓</div>
        <h3 className="font-display text-[28px] font-semibold">¡Listo!</h3>
        <p className="mt-2 text-mute">Se abrió WhatsApp con tu mensaje. Tocá «Enviar» y te respondemos.</p>
        <a href={url} className="mt-6 inline-flex rounded-2xl bg-[#178a4c] px-6 py-4 font-medium text-white">Abrir WhatsApp de nuevo</a>
      </div>
    );
  }

  const campo = (k) => `lead-input${err[k] ? "" : ""}`;
  return (
    <form onSubmit={enviar} noValidate className="grid gap-5 rounded-3xl border border-line bg-white p-6 shadow-[0_20px_50px_rgba(20,19,15,.08)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-[15px] font-medium">Nombre
          <input name="nombre" className={campo("nombre")} aria-invalid={!!err.nombre} value={f.nombre} onChange={set("nombre")} autoComplete="given-name" placeholder="Ej: Laura" />
        </label>
        <label className="grid gap-2 text-[15px] font-medium">Apellido
          <input name="apellido" className={campo("apellido")} aria-invalid={!!err.apellido} value={f.apellido} onChange={set("apellido")} autoComplete="family-name" placeholder="Ej: Gómez" />
        </label>
      </div>
      <label className="grid gap-2 text-[15px] font-medium">Instagram del negocio
        <input name="instagram" className={campo("instagram")} aria-invalid={!!err.instagram} value={f.instagram} onChange={set("instagram")} autoCapitalize="off" placeholder="@tunegocio" />
      </label>
      <fieldset className="grid gap-3">
        <legend className={`mb-1 text-[15px] font-medium ${err.video ? "text-[#cf6a5c]" : ""}`}>¿Qué tipo de video querés?{err.video ? " Elegí una opción." : ""}</legend>
        <div className="flex flex-wrap gap-2">
          {OPCIONES.map((o) => (
            <button type="button" key={o} data-opcion={o} onClick={() => { setF({ ...f, video: o }); setErr({ ...err, video: false }); }}
              className={`rounded-full border px-4 py-2.5 text-[14.5px] font-medium transition ${f.video === o ? "border-blue bg-blue text-white" : "border-line bg-paper text-ink hover:border-blue"}`}>{o}</button>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-3">
        <legend className="mb-1 text-[15px] font-medium">¿Qué voz preferís? <span className="block font-normal text-mute">Tenemos muchas voces de mujer y de hombre. Escuchá un ejemplo de cada una; después elegimos juntos la que mejor va con tu negocio.</span></legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {[["Voz femenina", "/videos/voz-femenina.mp3"], ["Voz masculina", "/videos/voz-masculina.mp3"]].map(([v, src]) => (
            <div key={v} className={`flex items-center gap-3 rounded-2xl border p-3 ${f.voz === v ? "border-blue bg-blue-soft" : "border-line bg-paper"}`}>
              <button type="button" aria-label={`Escuchar ${v.toLowerCase()}`} onClick={() => { document.querySelectorAll("audio[data-voz]").forEach((a) => { if (a.dataset.voz !== v) { a.pause(); a.currentTime = 0; } }); const a = document.querySelector(`audio[data-voz="${v}"]`); a.paused ? a.play() : a.pause(); }}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper hover:bg-blue">▶</button>
              <audio data-voz={v} src={src} preload="none" />
              <button type="button" data-voz-opcion={v} onClick={() => setF({ ...f, voz: v })} className="flex-1 text-left text-[15px] font-medium">{v}{f.voz === v ? " ✓" : ""}</button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setF({ ...f, voz: "Me da igual" })} className={`w-fit rounded-full border px-4 py-2 text-[14px] font-medium ${f.voz === "Me da igual" ? "border-blue bg-blue text-white" : "border-line bg-paper"}`}>Me da igual</button>
      </fieldset>
      {paquetes.length > 0 && (
        <label className="grid gap-2 text-[15px] font-medium">¿Qué paquete te interesa? <span className="font-normal text-mute">(opcional)</span>
          <select name="paquete" className="lead-input" value={f.paquete} onChange={set("paquete")}>
            <option value="">Todavía no sé</option>
            {paquetes.map((p) => <option key={p.nombre} value={p.nombre}>{p.nombre}</option>)}
          </select>
        </label>
      )}
      <input className="absolute -left-[9999px]" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={set("website")} />
      <button type="submit" id="enviar" className="rounded-2xl bg-blue px-6 py-4 text-[18px] font-medium text-white transition hover:bg-blue-deep">Quiero mi video</button>
      <p className="text-center text-[13px] text-mute">Se abre WhatsApp con tu mensaje listo: solo tocás «Enviar».</p>
    </form>
  );
}
