/* Cinta de clientes: una tarjeta por cliente con logo, nombre, rubro y lo que
   hicimos. Las apps internas no tienen web pública: esas llevan `instagram`
   (el usuario, sin @) y la tarjeta enlaza a su perfil. Sin ninguno, no hay link.
   `tono` es un tinte suave del color de cada marca, para el fondo de su logo. */
const CLIENTES = [
  { nombre: "Aberturas FAR", rubro: "Fábrica de aberturas", trabajo: "Web + presupuestador", logo: "aberturas-far.png", tono: "#E7EDF8", url: "https://www.aberturasfar.com/" },
  { nombre: "SCH Car Detail", rubro: "Detailing automotor", trabajo: "Sitio web", logo: "sch.png", tono: "#F7EAE6", url: "https://www.schcardetail.com/" },
  { nombre: "L&A 365", rubro: "Seguridad privada", trabajo: "Sitio web", logo: "la365.png", tono: "#F5EDD6", url: "https://la365seguridad.com/" },
  { nombre: "Papelera Roma", rubro: "Papelera", trabajo: "App de gestión", logo: "papelera-roma.png", tono: "#E0F0EC", instagram: "papeleraroma" },
  { nombre: "CHAO", rubro: "Indumentaria", trabajo: "Tienda online", logo: "chao.png", tono: "#E5EFF0", url: "https://www.chaoindumentaria.com/" },
  { nombre: "Virex", rubro: "Barbería", trabajo: "Panel de clientes", logo: "virex.svg", tono: "#1C1A16", instagram: "virex_barbershop" },
  { nombre: "Mi Mascota Cubierta", rubro: "Seguros para mascotas", trabajo: "Sitio + SEO", logo: "mi-mascota.png", tono: "#E1F0E8", url: "https://www.mimascotacubierta.com/" },
];

export default function Clientes() {
  return (
    <div className="border-y border-line/70 bg-cream/40 py-10 md:py-12">
      <div className="shell mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono-up text-blue mb-2">§ Clientes</p>
          <h2 className="font-display text-2xl md:text-[28px] font-semibold tracking-tight text-ink">
            Ya trabajan con nosotros.
          </h2>
        </div>
        <p className="flex items-center gap-3.5">
          <span className="font-display text-[52px] md:text-[60px] font-semibold leading-[0.8] tracking-tightest text-ink">
            {CLIENTES.length}
          </span>
          <span className="font-mono-up text-mute leading-[1.7]">
            negocios
            <br />
            <span className="text-ink">{CLIENTES.length} rubros distintos</span>
          </span>
        </p>
      </div>

      <div className="clientes-cinta overflow-hidden">
        {/* Dos mitades iguales: al correr -50% la segunda cae donde estaba la primera. */}
        <div className="marquee-track flex w-max">
          <Fila />
          <Fila copia />
        </div>
      </div>
    </div>
  );
}

function Fila({ copia = false }) {
  return (
    <ul
      className={`flex shrink-0 gap-4 py-3 pr-4 ${copia ? "clientes-copia" : ""}`}
      aria-hidden={copia || undefined}
    >
      {CLIENTES.map((c) => (
        <li key={c.nombre} className="shrink-0">
          <Tarjeta {...c} enfocable={!copia} />
        </li>
      ))}
    </ul>
  );
}

function Tarjeta({ nombre, rubro, trabajo, logo, tono, url: web, instagram, enfocable }) {
  const url = web ?? (instagram ? `https://www.instagram.com/${instagram}/` : null);
  const contenido = (
    <>
      <span
        className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl ring-1 ring-inset ring-ink/[0.06]"
        style={{ backgroundColor: tono }}
      >
        <img
          src={`/clientes/${logo}`}
          alt=""
          width={52}
          height={52}
          className="h-[52px] w-[52px] rounded-xl object-contain"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-display text-[17px] font-semibold leading-tight text-ink whitespace-nowrap">
            {nombre}
          </span>
          {url && (
            <span
              aria-hidden
              className="text-soft transition duration-200 group-hover:text-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          )}
        </span>
        <span className="mt-1 block text-[14px] text-mute whitespace-nowrap">{rubro}</span>
        <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-blue-soft px-2.5 py-1 font-mono-up text-[10px] text-blue-deep whitespace-nowrap">
          <span className="h-1 w-1 rounded-full bg-blue" />
          {trabajo}
        </span>
      </span>
    </>
  );

  const clases =
    "group flex w-[300px] items-center gap-4 rounded-2xl border border-line bg-white px-4 py-4 " +
    "shadow-[0_1px_2px_rgba(20,19,15,0.04),0_10px_28px_-14px_rgba(20,19,15,0.18)] transition duration-200";

  if (!url) return <div className={clases}>{contenido}</div>;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${nombre}, ${rubro}: ${trabajo}`}
      tabIndex={enfocable ? undefined : -1}
      className={`${clases} hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_2px_4px_rgba(20,19,15,0.05),0_18px_36px_-14px_rgba(20,19,15,0.24)]`}
    >
      {contenido}
    </a>
  );
}
