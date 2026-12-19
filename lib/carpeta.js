// La «carpeta» que se vende en /videos: OPERONSTUDIO + el tutorial, en un zip guardado en Vercel Blob (privado).
// Se cobra con Mercado Pago (Checkout Pro). Variables de entorno (las carga Tomi en Vercel, nunca en el código):
//   MP_ACCESS_TOKEN        Access Token de producción de la app de Mercado Pago
//   BLOB_READ_WRITE_TOKEN  lo crea Vercel al conectar el Blob store privado al proyecto
export const CARPETA = {
  id: "operonstudio-carpeta",
  titulo: "Carpeta OPERONSTUDIO + tutorial",
  precio: 300000, // ARS. Si cambia, cambiar también CURSO.precio en app/videos/page.jsx
  archivo: "OPERONSTUDIO.zip", // nombre del blob privado
  prefijo: "operonstudio-", // external_reference de cada compra
};
export const SITE = "https://operonhub.com";
export const mpListo = () => Boolean(process.env.MP_ACCESS_TOKEN);

/** Consulta un pago en Mercado Pago y dice si es una compra válida de la carpeta. */
export async function verificarPago(paymentId, ref) {
  if (!/^\d{6,20}$/.test(String(paymentId || "")) || !String(ref || "").startsWith(CARPETA.prefijo)) return { ok: false, estado: "invalido" };
  const r = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, { headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` }, cache: "no-store" });
  if (!r.ok) return { ok: false, estado: "invalido" };
  const p = await r.json();
  const esCarpeta = p.external_reference === ref && p.currency_id === "ARS" && Number(p.transaction_amount) >= CARPETA.precio;
  if (!esCarpeta) return { ok: false, estado: "invalido" };
  if (p.status === "approved") return { ok: true, estado: "aprobado" };
  if (p.status === "pending" || p.status === "in_process") return { ok: false, estado: "pendiente" };
  return { ok: false, estado: "rechazado" };
}
