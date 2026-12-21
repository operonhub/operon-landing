// La «carpeta» que se vende en /videos: OPERONSTUDIO + el tutorial, en un zip guardado en Vercel Blob (privado).
// Se cobra con Mercado Pago, Checkout Pro con la API de Órdenes (POST /v1/orders). Variables de entorno (las carga
// Tomi en Vercel, nunca en el código):
//   MP_ACCESS_TOKEN        Access Token de producción de la app de Mercado Pago
//   BLOB_READ_WRITE_TOKEN  lo crea Vercel al conectar el Blob store privado al proyecto
//   CARPETA_SCRIPT_URL     dirección del script de Google (planilla de ventas + mail con el link). Opcional.
//   CARPETA_SCRIPT_SECRETO la misma palabra secreta que tiene el script en «Propiedades del script».
export const CARPETA = {
  titulo: "Carpeta OPERONSTUDIO · Operon",
  precio: 50000, // ARS. Si cambia, cambiar también CURSO.precio en app/videos/page.jsx
  archivo: "OPERONSTUDIO.zip", // nombre del blob privado
  prefijo: "operonstudio-", // external_reference de cada compra (máx. 64: letras, números, - y _)
};
export const SITE = "https://operonhub.com";
// Cómo se vende por ahora: "whatsapp" (botón «Quiero la carpeta» que abre WhatsApp; se cobra y se manda a mano) o
// "mercadopago" (cobro y descarga automática). Para volver a Mercado Pago, cambiar esta línea a "mercadopago".
export const VENTA = "mercadopago";
export const mpListo = () => VENTA === "mercadopago" && Boolean(process.env.MP_ACCESS_TOKEN);
export const WHATSAPP_CARPETA = "https://wa.me/5491172385877?text=" + encodeURIComponent("Hola! Quiero la carpeta OPERONSTUDIO.");
const MP = "https://api.mercadopago.com";
const auth = () => ({ Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` });

/** Crea la orden de Checkout Pro y devuelve el link de pago (checkout_url). */
export async function crearOrden(email, ref, idempotencia) {
  const monto = CARPETA.precio.toFixed(2);
  const r = await fetch(`${MP}/v1/orders`, {
    method: "POST",
    headers: { ...auth(), "Content-Type": "application/json", "X-Idempotency-Key": idempotencia },
    body: JSON.stringify({
      type: "online",
      processing_mode: "manual",
      total_amount: monto,
      external_reference: ref,
      description: CARPETA.titulo,
      payer: { email },
      items: [{ title: CARPETA.titulo, quantity: 1, unit_price: monto }],
      expiration_time: "P1D",
      config: {
        statement_descriptor: "OPERON",
        online: { success_url: `${SITE}/videos/descarga`, pending_url: `${SITE}/videos/descarga`, failure_url: `${SITE}/videos?pago=no`, auto_return: "approved" },
      },
    }),
  });
  if (!r.ok) { console.error("MP crear orden", r.status, await r.text()); return null; }
  return (await r.json()).checkout_url || null;
}

/** Trae la orden de Mercado Pago (o null). */
export async function obtenerOrden(orderId) {
  if (!/^[A-Za-z0-9_-]{6,64}$/.test(String(orderId || ""))) return null;
  const r = await fetch(`${MP}/v1/orders/${orderId}`, { headers: auth(), cache: "no-store" });
  return r.ok ? r.json() : null;
}

/** Estado de una orden de la carpeta: aprobado, pendiente, rechazado o invalido. */
export function estadoOrden(o, ref) {
  if (!o || !String(o.external_reference || "").startsWith(CARPETA.prefijo) || (ref && o.external_reference !== ref) || o.currency !== "ARS" || Number(o.total_amount) < CARPETA.precio) return "invalido";
  const acreditado = (o.transactions?.payments || []).some((p) => p.status === "processed" && p.status_detail === "accredited");
  if (o.status === "processed" && acreditado && Number(o.total_paid_amount) >= CARPETA.precio) return "aprobado";
  if (["created", "action_required", "processing"].includes(o.status)) return "pendiente";
  return "rechazado";
}

export const linkDescarga = (o) => `${SITE}/videos/descarga?order_id=${encodeURIComponent(o.id)}&external_reference=${encodeURIComponent(o.external_reference)}`;

/** Anota en la planilla de Google (por medio del script). tipo «inicio»: puso el email y fue a pagar; tipo «pago»: pagó.
 *  Si no están CARPETA_SCRIPT_URL y CARPETA_SCRIPT_SECRETO, no hace nada. Nunca frena la compra. */
export async function anotarEnPlanilla(datos) {
  const url = process.env.CARPETA_SCRIPT_URL, secreto = process.env.CARPETA_SCRIPT_SECRETO;
  if (!url || !secreto) return false;
  try { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, redirect: "follow", body: JSON.stringify({ secreto, ...datos }) }); return r.ok; }
  catch (e) { console.error("planilla", e); return false; }
}

/** Marca la compra como pagada en la planilla (el script no la repite). */
export const avisarCompra = (o) => o ? anotarEnPlanilla({ tipo: "pago", ref: o.external_reference, orden: o.id, email: o.payer?.email || "", monto: o.total_amount, link: linkDescarga(o) }) : false;

/** Consulta la orden en Mercado Pago y dice si es una compra pagada de la carpeta. No confía en los parámetros del link. */
export async function verificarOrden(orderId, ref) {
  if (!String(ref || "").startsWith(CARPETA.prefijo)) return { ok: false, estado: "invalido" };
  const o = await obtenerOrden(orderId), estado = estadoOrden(o, ref);
  return { ok: estado === "aprobado", estado, orden: o };
}
