/* ==========================================================
   Cotizaciones — agrega nuevas propuestas en este arreglo.
   Cada cotización vive en su propia carpeta: /cotizaciones/<slug>/
   ========================================================== */
const COTIZACIONES = [
  {
    slug: "sorteo",
    codigo: "COT-2026-001",
    titulo: "Plataforma de Rifas, Sorteos y Raspaditas",
    resumen: "Apps Android e iOS, billetera digital con QR y tarjetas, siete modalidades de raspaditas, panel web y Risk Management Engine.",
    tipo: "Android + iOS + Web",
    estado: "En revisión",
    emoji: "🎟️",
    cover: "linear-gradient(135deg,#4a0e99 0%,#8a1fd6 55%,#c026d3 100%)",
    tags: ["Billetera digital", "Raspaditas", "Risk Management"],
    fecha: "2026-11-04",
  },
  {
    slug: "adelantos",
    codigo: "COT-2026-002",
    titulo: "Sistema de Adelantos",
    resumen: "Crédito para pedidos de clientes Renova: apps para cliente, captador y cobrador, cobranza digital y simulador del piloto.",
    tipo: "Fintech",
    estado: "En revisión",
    emoji: "💸",
    cover: "linear-gradient(135deg,#0ea5e9 0%,#5b4bff 55%,#10b981 100%)",
    tags: ["Cobranza digital", "Comisiones", "Integración Renova"],
    fecha: "2026-11-04",
  },
  {
    slug: "nexora",
    codigo: "COT-2026-003",
    titulo: "Agentes de IA de texto y voz · Nexora",
    resumen: "Asesores virtuales por WhatsApp y teléfono para la venta de paneles solares, integrados al sistema y CRM de Nexora.",
    tipo: "Inteligencia artificial",
    estado: "En revisión",
    emoji: "☀️",
    cover: "linear-gradient(135deg,#05070d 0%,#1f6fe5 50%,#ff7a1a 100%)",
    tags: ["Agente de voz", "WhatsApp", "Integración CRM"],
    fecha: "2026-12-07",
  },
  {
    slug: "raspaditas",
    codigo: "COT-2026-003",
    titulo: "Plataforma de Raspaditas Digitales y Físicas",
    resumen: "Apps Android e iOS, plataforma web, cinco modalidades de raspaditas, tarjetas físicas con QR, app para vendedores y panel administrativo.",
    tipo: "Android + iOS + Web",
    estado: "En revisión",
    emoji: "🎫",
    cover: "linear-gradient(135deg,#3b0a8f 0%,#7c22d9 55%,#f5b301 100%)",
    tags: ["Raspaditas físicas", "Códigos QR", "App de vendedores"],
    fecha: "2026-11-11",
  },
  {
    slug: "cuidado",
    codigo: "COT-2026-004",
    titulo: "Plataforma Web de Cuidado y Asistencia a Domicilio",
    resumen: "Conecta a las familias con el personal de atención: solicitudes en línea, portales para clientes y personal, panel administrativo y pagos QR dinámicos.",
    tipo: "Plataforma web",
    estado: "En revisión",
    emoji: "🏡",
    cover: "linear-gradient(135deg,#0f2942 0%,#17907f 55%,#5fd4b4 100%)",
    tags: ["Pagos QR", "Portal de clientes", "Panel administrativo"],
    fecha: "2026-12-07",
  }
];

const list = document.getElementById("qList");
const empty = document.getElementById("qEmpty");
const search = document.getElementById("qSearch");
const filtersEl = document.getElementById("qFilters");
const tipos = ["Todas", ...new Set(COTIZACIONES.map((c) => c.tipo))];
let filtro = "Todas";

filtersEl.innerHTML = tipos.map((t) => `<button type="button" data-t="${t}" class="${t === filtro ? "on" : ""}">${t}</button>`).join("");
filtersEl.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  filtro = b.dataset.t;
  filtersEl.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  render();
});
search.addEventListener("input", render);

const fmtFecha = (s) => new Date(s + "T12:00:00").toLocaleDateString("es-BO", { day: "2-digit", month: "short", year: "numeric" });

function render() {
  const q = search.value.trim().toLowerCase();
  const items = COTIZACIONES.filter((c) =>
    (filtro === "Todas" || c.tipo === filtro) &&
    (!q || [c.titulo, c.resumen, c.codigo, ...c.tags].join(" ").toLowerCase().includes(q))
  );
  empty.hidden = items.length > 0;
  list.innerHTML = items.map((c) => `
    <a class="card card-hover q-card" href="${c.slug}/">
      <div class="q-cover" style="--cover:${c.cover}">
        <span class="chip">${c.estado}</span>
        <span class="q-emoji" aria-hidden="true">${c.emoji}</span>
      </div>
      <div class="q-body">
        <div class="q-meta"><span class="chip">${c.tipo}</span>${c.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <h3>${c.titulo}</h3>
        <p>${c.resumen}</p>
        <div class="q-foot"><small>${c.codigo} · ${fmtFecha(c.fecha)}</small><span class="btn btn-sm btn-primary">Ver propuesta →</span></div>
      </div>
    </a>`).join("") + (q || filtro !== "Todas" ? "" : `
    <a class="q-new" href="../#contacto">
      <div><div class="plus">+</div><b>¿Tienes un nuevo proyecto?</b><span>Solicita tu cotización</span></div>
    </a>`);
}
render();
