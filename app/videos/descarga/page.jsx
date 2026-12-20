import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DescargaAuto from "@/components/DescargaAuto";
import { mpListo, verificarOrden, avisarCompra } from "@/lib/carpeta";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tu carpeta OPERONSTUDIO", robots: { index: false, follow: false } };

const WHATSAPP = "https://wa.me/5491172385877?text=" + encodeURIComponent("Hola, compré la carpeta OPERONSTUDIO y necesito ayuda con la descarga.");

export default async function Descarga({ searchParams }) {
  const id = searchParams?.order_id;
  const ref = searchParams?.external_reference;
  const v = mpListo() && id ? await verificarOrden(id, ref) : { ok: false, estado: "invalido" };
  if (v.ok) await avisarCompra(v.orden); // por si el aviso de Mercado Pago no llegó: el script no manda dos veces
  const titulo = v.ok ? "¡Gracias por tu compra!" : v.estado === "pendiente" ? "Tu pago está en proceso" : "No encontramos tu pago";
  return (
    <>
      <Nav />
      <main className="shell py-24">
        <div className="mx-auto max-w-[640px] rounded-3xl bg-ink p-8 text-paper">
          <div className="font-mono-up text-sol">Carpeta OPERONSTUDIO</div>
          <h1 className="mt-3 font-display text-[40px] font-bold leading-tight">{titulo}</h1>
          {v.ok && <>
            <p className="mt-4 text-[16px] text-paper/80">La descarga empieza sola. Adentro está OPERONSTUDIO y el tutorial; abrí primero el archivo LEEME-PRIMERO.txt.</p>
            <p className="mt-2 text-[14px] text-paper/60">Guardá esta página en favoritos: con este mismo link podés volver a descargarla cuando quieras.</p>
            <DescargaAuto href={`/api/carpeta/descarga?order_id=${encodeURIComponent(id)}&ref=${encodeURIComponent(ref)}`} />
          </>}
          {v.estado === "pendiente" && <p className="mt-4 text-[16px] text-paper/80">Cuando Mercado Pago lo acredite, volvé a abrir este mismo link y la descarga va a arrancar sola.</p>}
          {!v.ok && <a href={WHATSAPP} className="mt-6 inline-flex rounded-2xl border border-white/30 px-5 py-3.5 font-medium">Escribinos por WhatsApp</a>}
        </div>
      </main>
      <Footer />
    </>
  );
}
