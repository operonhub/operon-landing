import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VideosForm from "@/components/VideosForm";
import ContactModal from "@/components/ContactModal";
import VideoSonido from "@/components/VideoSonido";
import ComprarCarpeta from "@/components/ComprarCarpeta";
import { mpListo, WHATSAPP_CARPETA } from "@/lib/carpeta";

const SITE = "https://operonhub.com";

// Precios de lanzamiento (propuesta del 18/12/2026; Tomi puede bajarlos).
const PAQUETES = [
  { nombre: "1 video de prueba", precio: "$25.000", detalle: "Para ver cómo queda tu negocio contado así." },
  { nombre: "Pack 5 videos", precio: "$100.000", detalle: "$20.000 por video. Para un mes de publicaciones.", destacado: true },
  { nombre: "Pack 10 videos", precio: "$180.000", antes: "$200.000", promo: "Promo de lanzamiento", detalle: "$18.000 por video. Para dos meses, o publicar más seguido." },
];
const CURSO = {
  nombre: "Carpeta OPERONSTUDIO",
  precio: "$50.000", // si cambia, cambiar también CARPETA.precio en lib/carpeta.js
  detalle: "El programa de Operon para hacer videos como estos, listo para usar con Claude, y un video que te muestra cómo instalarlo. Después, Claude te guía paso a paso en cada video.",
  incluye: ["OPERONSTUDIO, el programa que arma los videos", "Video: cómo instalarlo, paso a paso", "Claude te guía en cada video: te propone ganchos y cierres para elegir", "Dibujos listos, tus fotos y tu logo, portadas automáticas", "Ejemplos para probar sin gastar crédito de voz", "Licencia para hacer videos para vos o para tus clientes"],
  requisitos: ["Computadora con Windows o Mac", "Plan pago de Claude (Pro o Max)", "Cuenta en ElevenLabs (para la voz)"],
};
const TIPOS = [
  { titulo: "Con una historia", texto: "Un personaje, un problema y un giro. Engancha aunque no conozcan tu marca.", videos: [[10, "El funebrero · Operon"], [4, "Curifutbol · 717 mil"], [5, "Curifutbol · 265 mil"]] },
  { titulo: "Para promocionar un producto", texto: "Tus productos, precios y novedades, con tu estética.", videos: [[7, "Llegó lo nuevo · CHAO"], [8, "Para regalar · CHAO"]] },
  { titulo: "Para mostrar tu web o tienda online", texto: "Cómo se compra, paso a paso, con capturas reales de tu sitio.", videos: [[9, "Así se navega · CHAO"]] },
  { titulo: "Demostración de tu producto o app", texto: "Qué problema resuelve y cómo se usa, con la pantalla real.", videos: [[1, "El aumento · Operon"], [2, "El papel perdido · Operon"], [3, "La cuenta · Operon"]] },
];
const INCLUYE = ["Duración de 30 a 45 segundos", "Guion con gancho, pensado para tu negocio", "Voz en off femenina o masculina", "Dibujos animados y efectos de sonido", "Subtítulos grandes", "Portada y texto para el posteo", "Formato vertical para Reels, TikTok y Shorts"];

export const metadata = {
  title: "Videos animados para tu negocio",
  description: "Videos dibujados con voz y subtítulos para Reels y TikTok. Mirá el caso CurifutbolARG: +5,7 millones de vistas.",
  alternates: { canonical: `${SITE}/videos` },
  openGraph: { type: "website", url: `${SITE}/videos`, title: "Videos animados para tu negocio · Operon", description: "Videos dibujados con voz y subtítulos, listos para Reels y TikTok." },
};

const Video = ({ n, etiqueta }) => <VideoSonido src={`/videos/v${n}.mp4`} poster={`/videos/v${n}.jpg`} etiqueta={etiqueta} className="aspect-[9/16]" />;

export default function VideosPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden bg-paper text-ink">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[620px] w-[620px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(31,64,194,.14), rgba(31,64,194,0) 70%)" }} aria-hidden />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.25]" aria-hidden />

        {/* ---- hero */}
        <section className="shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
          <div>
            <div className="mb-5 font-mono-up text-blue">§ Videos animados para negocios</div>
            <h1 className="font-display font-semibold leading-[0.96] tracking-tightest" style={{ fontSize: "clamp(40px, 6.4vw, 84px)" }}>
              Videos dibujados que <em className="not-italic text-blue">frenan el scroll</em>.
            </h1>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink/90 lg:text-[19px]">
              Contamos lo que hace tu negocio con dibujos, voz y subtítulos. Listos para subir a Reels, TikTok y Shorts. Sin cámara y sin actores.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quiero" className="rounded-2xl bg-blue px-6 py-4 text-[17px] font-medium text-white hover:bg-blue-deep">Quiero mi video →</a>
              <a href="#precios" className="rounded-2xl border border-line bg-white px-6 py-4 text-[17px] font-medium hover:border-blue">Ver precios</a>
              <a href="#carpeta" className="rounded-2xl bg-ink px-6 py-4 text-[17px] font-medium text-paper hover:bg-ink/90">Quiero hacerlo yo →</a>
            </div>
          </div>
          <div className="mx-auto w-[min(290px,72vw)] rotate-[3deg] rounded-[36px] bg-gradient-to-br from-[#2a3350] via-[#8fa0c8] to-[#222a48] p-2.5 shadow-[0_30px_70px_rgba(0,0,20,.35)]">
            <VideoSonido src="/videos/reel-negocios.mp4" poster="/videos/reel-negocios.jpg" className="aspect-[9/16] w-full" redondeo="rounded-[28px]" />
          </div>
        </section>

        {/* ---- el caso */}
        <section className="relative bg-white py-16 lg:py-24">
          <div className="shell grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <div className="mb-4 font-mono-up text-blue">§ Un caso real</div>
              <h2 className="font-display font-semibold leading-[1] tracking-tightest" style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}>Un canal de fútbol que arrancó <span className="text-blue">de cero</span>.</h2>
              <p className="mt-5 max-w-[50ch] text-[17px] leading-[1.6] text-mute">CurifutbolARG cuenta curiosidades del fútbol argentino con estos mismos videos dibujados. Empezó a mediados de noviembre. Y funciona también en nichos chicos, como Crónicas del Tablero, de ajedrez.</p>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-[#0f1a5c] to-blue p-6 text-white sm:p-8">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-white font-display text-xl font-bold text-blue">C</span><div><div className="font-medium">CurifutbolARG</div><div className="text-[13px] text-white/70">TikTok + Instagram</div></div></div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="col-span-2 rounded-2xl bg-white/10 p-4"><div className="font-display text-[56px] font-bold leading-none text-sol">+5,7 M</div><div className="mt-1 text-[14px] text-white/80">visualizaciones en TikTok e Instagram</div></div>
                {[["+9.000", "seguidores"], ["717 mil", "vistas en un solo video"], ["3,7 M", "en TikTok"], ["2,1 M", "en Instagram"]].map(([a, b]) => (
                  <div key={a} className="rounded-2xl bg-white/10 p-4"><div className="font-display text-[30px] font-bold leading-none text-sol">{a}</div><div className="mt-1 text-[13.5px] text-white/80">{b}</div></div>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] text-white/60">Datos de TikTok Studio y de Instagram al 18/12/2026, desde que se abrieron las cuentas.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://www.tiktok.com/@curifutbolarg" target="_blank" rel="noopener" className="rounded-full bg-white px-4 py-2 text-[14px] font-medium text-blue hover:bg-sol hover:text-ink">Ver en TikTok ↗</a>
                <a href="https://www.instagram.com/curifutbolarg/" target="_blank" rel="noopener" className="rounded-full bg-white px-4 py-2 text-[14px] font-medium text-blue hover:bg-sol hover:text-ink">Ver en Instagram ↗</a>
              </div>
              <a href="https://www.tiktok.com/@cronicasdeltabler" target="_blank" rel="noopener" className="mt-5 flex items-center gap-4 rounded-2xl bg-white/10 p-4 hover:bg-white/15">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-2xl text-ink">♟</span>
                <span className="flex-1"><span className="block font-medium">Crónicas del Tablero · historias de ajedrez</span><span className="block text-[13.5px] text-white/75">Un nicho chico: +85 mil vistas en 16 videos y uno con 35 mil. En TikTok, al 18/12/2026.</span></span>
              </a>
            </div>
          </div>
        </section>

        {/* ---- la carpeta */}
        <section id="carpeta" className="relative bg-ink py-16 text-paper lg:py-24">
          <div className="shell">
            <div className="mb-4 font-mono-up text-sol">§ Hacelos vos</div>
            <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
              <div>
                <h2 className="font-display font-semibold leading-[1] tracking-tightest" style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}>{CURSO.nombre}</h2>
                <div className="mt-5 flex items-baseline gap-3"><span className="font-display text-[56px] font-bold leading-none text-sol">{CURSO.precio}</span><span className="text-[15px] text-paper/70">pago único</span></div>
                <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-paper/80">{CURSO.detalle}</p>
                <ul className="mt-6 grid gap-2 text-[15.5px] text-paper/90">{CURSO.incluye.map((r) => <li key={r} className="flex gap-2"><span className="text-sol">✓</span>{r}</li>)}</ul>
                <div className="mt-8">
                  {mpListo() ? <><ComprarCarpeta className="inline-flex justify-center rounded-2xl bg-sol px-6 py-4 text-[17px] font-medium text-ink disabled:opacity-60" /><p className="mt-2 text-[13px] text-paper/60">Pagás con Mercado Pago y la carpeta se descarga sola.</p></>
                    : <><a href={WHATSAPP_CARPETA} target="_blank" rel="noopener" className="inline-flex rounded-2xl bg-sol px-6 py-4 text-[17px] font-medium text-ink">Quiero la carpeta</a><p className="mt-2 text-[13px] text-paper/60">Te abre WhatsApp con el mensaje listo. Te pasamos cómo pagar y te mandamos la carpeta.</p></>}
                </div>
                <div className="mt-8 rounded-2xl bg-white/10 p-5">
                  <div className="mb-3 text-[15px] font-medium">Qué necesitás tener</div>
                  <ul className="grid gap-2 text-[15px] text-paper/85">{CURSO.requisitos.map((r) => <li key={r} className="flex gap-2"><span className="text-sol">•</span>{r}</li>)}</ul>
                </div>
              </div>
              <div className="mx-auto w-[min(340px,80vw)]">
                <VideoSonido src="/videos/carpeta-instalar.mp4" poster="/videos/carpeta-instalar.jpg" className="aspect-[9/16] w-full" /><div className="mt-2 text-center text-[14px] text-paper/70">Así se instala la carpeta</div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- ejemplos por tipo */}
        <section className="shell relative py-16 lg:py-24">
          <div className="mb-4 font-mono-up text-blue">§ Tipos de video</div>
          <h2 className="font-display font-semibold leading-[1] tracking-tightest" style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}>¿Qué video necesitás?</h2>
          <div className="mt-10 grid gap-12">
            {TIPOS.map((tp) => (
              <div key={tp.titulo} className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
                <div><h3 className="font-display text-[26px] font-semibold leading-tight">{tp.titulo}</h3><p className="mt-2 max-w-[42ch] text-[16px] text-mute">{tp.texto}</p></div>
                <div className="grid grid-cols-3 gap-3">{tp.videos.map(([n, et]) => <Video key={n} n={n} etiqueta={et} />)}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] text-mute">Vistas de CurifutbolARG en TikTok al 18/12/2026. Los videos de CHAO Indumentaria se muestran como ejemplo.</p>
        </section>

        {/* ---- precios */}
        <section id="precios" className="relative bg-cream/60 py-16 lg:py-24">
          <div className="shell">
            <div className="mb-4 font-mono-up text-blue">§ Precios</div>
            <h2 className="font-display font-semibold leading-[1] tracking-tightest" style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}>Elegí cuántos videos.</h2>
            <p className="mt-4 inline-flex rounded-full bg-sol/40 px-4 py-1.5 text-[14px] font-medium">Precios de lanzamiento, en pesos argentinos</p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PAQUETES.map((p) => (
                <div key={p.nombre} className={`relative rounded-3xl border p-7 ${p.destacado ? "border-blue bg-white shadow-[0_20px_50px_rgba(31,64,194,.15)]" : "border-line bg-white"}`}>
                  {p.destacado && <span className="absolute -top-3 left-7 rounded-full bg-blue px-3 py-1 font-mono-up text-white">Más elegido</span>}
                  {p.promo && <span className="absolute -top-3 left-7 rounded-full bg-sol px-3 py-1 font-mono-up text-ink">{p.promo}</span>}
                  <div className="text-[17px] font-medium">{p.nombre}</div>
                  <div className="mt-3 flex items-baseline gap-3">{p.antes && <span className="font-display text-[22px] font-medium text-soft line-through">{p.antes}</span>}<span className="font-display text-[44px] font-bold leading-none">{p.precio}</span></div>
                  <p className="mt-3 text-[15px] text-mute">{p.detalle}</p>
                  <a href="#quiero" className={`mt-6 inline-flex w-full justify-center rounded-2xl px-5 py-3.5 font-medium ${p.destacado ? "bg-blue text-white hover:bg-blue-deep" : "border border-line hover:border-blue"}`}>Quiero este</a>
                </div>
              ))}
            </div>
            <a href="#carpeta" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-ink p-6 text-paper hover:bg-ink/90">
              <span><span className="font-mono-up text-sol">¿Querés hacerlos vos?</span><span className="mt-1 block text-[18px] font-medium">Carpeta OPERONSTUDIO · {CURSO.precio}</span></span>
              <span className="rounded-2xl bg-sol px-5 py-3 font-medium text-ink">Ver la carpeta ↑</span>
            </a>
            <div className="mt-8 rounded-3xl border border-line bg-white p-6">
              <div className="mb-3 text-[15px] font-medium">Cada video incluye</div>
              <ul className="grid gap-2 text-[15px] text-ink/85 sm:grid-cols-2 lg:grid-cols-3">{INCLUYE.map((i) => <li key={i} className="flex gap-2"><span className="text-blue">✓</span>{i}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* ---- cómo trabajamos */}
        <section className="shell relative py-16 lg:py-24">
          <div className="mb-4 font-mono-up text-blue">§ Cómo trabajamos</div>
          <div className="grid gap-4 md:grid-cols-4">
            {[["Nos dejás tus datos", "Completás el formulario y te escribimos para conocer tu negocio."], ["Armamos el guion", "Te proponemos ideas y ganchos. Elegís y ajustamos."], ["Lo dibujamos", "Voz, dibujos animados, subtítulos y efectos de sonido."], ["Listo para subir", "Te entregamos el video vertical, con portada y texto para el posteo."]].map(([t, d], i) => (
              <div key={t} className="rounded-2xl border border-line bg-white p-6"><div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-blue font-display text-lg font-bold text-white">{i + 1}</div><div className="text-[18px] font-medium">{t}</div><p className="mt-1 text-[15px] text-mute">{d}</p></div>
            ))}
          </div>
        </section>

        {/* ---- formulario */}
        <section id="quiero" className="relative bg-blue-soft/50 py-16 lg:py-24">
          <div className="shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <div className="mb-4 font-mono-up text-blue">§ Tu video</div>
              <h2 className="font-display font-semibold leading-[1] tracking-tightest" style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}>¿Querés <span className="text-blue">tu video</span>?</h2>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-mute">Completá estos datos y escribinos por WhatsApp con un toque.</p>
            </div>
            <VideosForm paquetes={[...PAQUETES, { nombre: CURSO.nombre }]} />
          </div>
        </section>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
