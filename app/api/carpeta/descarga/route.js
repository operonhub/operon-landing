// Descarga de la carpeta: solo con un pago aprobado de Mercado Pago (se vuelve a verificar acá, no se confía en el link).
import { get } from "@vercel/blob";
import { CARPETA, mpListo, verificarPago } from "@/lib/carpeta";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!mpListo()) return new Response("No disponible", { status: 503 });
  const q = new URL(request.url).searchParams;
  const v = await verificarPago(q.get("payment_id"), q.get("ref"));
  if (!v.ok) return new Response(v.estado === "pendiente" ? "Tu pago todavía no se acreditó." : "Pago no válido.", { status: 403 });
  const res = await get(CARPETA.archivo, { access: "private" });
  if (!res) return new Response("Archivo no encontrado. Escribinos por WhatsApp y te lo mandamos.", { status: 404 });
  return new Response(res.stream, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${CARPETA.archivo}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
