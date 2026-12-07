/* ==========================================================
   Nexora · Agentes de IA de texto y voz
   1) COTIZACION → módulos, precios, operación mensual, cronograma
   2) Demo animada (texto y voz)
   3) Calculadora de retorno
   ========================================================== */
const COTIZACION = {
  tc: 12.09,
  modulos: [
    ["Agente de texto omnicanal", "WhatsApp Business, chat web, Instagram y Messenger. Respuestas, calificación de leads, envío de fichas y fotos de productos.", 2500],
    ["Agente de voz", "Atiende y realiza llamadas en español natural, entiende interrupciones, transcribe y resume cada llamada. Línea propia o SIP.", 3000],
    ["Central telefónica Asterisk", "Instalación y configuración de la central para llamadas entrantes y salientes del agente de voz, troncal SIP, colas, grabación y transferencia a asesores.", 0],
    ["Integración con Meta Business", "Conexión de la API oficial de WhatsApp Business, Instagram y Messenger sobre la empresa ya validada de Nexora; números, plantillas y webhooks.", 0],
    ["Integración con sistema y CRM", "Conexión a las APIs de Nexora: consulta de productos, stock, pedidos y clientes; creación y actualización de leads.", 1800],
    ["Panel de supervisión", "Conversaciones en vivo, toma de control por un asesor, métricas de atención y conversión, ajuste de instrucciones sin programar.", 1200],
    ["Pruebas, capacitación y puesta en marcha", "Pruebas con casos reales, capacitación al equipo y acompañamiento en la salida en vivo.", 800],
  ],
  apis: ["Desarrollo de APIs en el sistema de Nexora", "Construcción, documentación y seguridad (tokens, límites, registros) de los endpoints que necesitan los agentes.", 3200],
  soporte: 390,             // USD/mes
  costoConversacion: 0.03,  // USD por conversación de texto (IA)
  costoMinutoVoz: 0.12,     // USD por minuto (voz + telefonía)
  minPorLlamada: 3,
  shareVoz: 0.4,
};

const ENDPOINTS = [
  ["GET /productos", "Catálogo de paneles, inversores, baterías y kits con precio y stock"],
  ["GET /clientes?telefono=", "Identificar al cliente que escribe o llama"],
  ["POST /leads", "Crear la oportunidad con consumo, ubicación y sistema sugerido"],
  ["PATCH /leads/{id}", "Mover de etapa, agregar notas y resumen de la conversación"],
  ["GET /pedidos/{id}", "Estado del pedido, envío e instalación"],
  ["GET /agenda/disponibilidad", "Horarios libres para visitas técnicas"],
  ["POST /agenda/visitas", "Reservar la visita técnica"],
  ["POST /cotizaciones", "Generar la cotización formal en PDF desde el sistema"],
];

const $ = (s) => document.querySelector(s);
const usd = (n) => "USD " + Math.round(n).toLocaleString("es-BO");
const bs = (n) => "Bs " + Math.round(n).toLocaleString("es-BO");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- Capacidades ---------------- */
const CAPS = [
  ["💬", "Responde en segundos", "Atiende cientos de conversaciones a la vez, de día, de noche y en feriados.", "Texto"],
  ["🎙️", "Habla como una persona", "Voz natural con acento local, entiende interrupciones y ruido, y sabe cuándo callar.", "Voz"],
  ["📇", "Todo queda en el CRM", "Crea el lead, lo califica, lo mueve de etapa y deja el resumen de cada conversación.", "Integración"],
  ["📅", "Agenda visitas técnicas", "Consulta disponibilidad y reserva la visita sin intervención del equipo.", "Integración"],
  ["🔁", "Hace seguimiento", "Llama o escribe a los leads que no respondieron y recuerda visitas e instalaciones.", "Texto + voz"],
  ["📦", "Informa pedidos", "Estado del pedido, envío e instalación consultado directo en su sistema.", "Integración"],
  ["🙋", "Escala a un humano", "Transfiere a un asesor con todo el contexto cuando el cliente lo pide o el caso lo amerita.", "Panel"],
  ["📊", "Mide y mejora", "Métricas de atención, conversión y motivos de consulta para tomar decisiones.", "Panel"],
];
$("#caps").innerHTML = CAPS.map(([i, t, d, tag], k) => `
  <div class="card cap reveal" style="transition-delay:${(k % 3) * 80}ms">
    <div class="icon-badge">${i}</div><h3>${t}</h3><p>${d}</p><span class="tag">${tag}</span>
  </div>`).join("");

/* ---------------- APIs: quién las construye ---------------- */
let withApi = false;
function renderApi() {
  document.querySelectorAll("#apiSeg button").forEach((b) => b.classList.toggle("on", +b.dataset.api === +withApi));
  $("#apiExplain").innerHTML = withApi
    ? `Servisofts desarrolla estos endpoints dentro del sistema de Nexora, con autenticación por token y documentación. <b>Se suma ${usd(COTIZACION.apis[2])} y 3 semanas.</b>`
    : `Nexora expone estos endpoints y Servisofts los integra. Si alguno no existe, lo desarrollamos solo a él.`;
  $("#endpoints").innerHTML = ENDPOINTS.map(([c, d], i) =>
    `<div class="ep" style="animation-delay:${i * 50}ms"><code>${c}</code><span>${d}</span></div>`).join("");
  $("#optApi").checked = withApi;
  renderInvest(); renderTimeline();
}
$("#apiSeg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { withApi = b.dataset.api === "1"; renderApi(); } });
$("#optApi").addEventListener("change", (e) => { withApi = e.target.checked; renderApi(); });

/* ---------------- Inversión ---------------- */
const total = () => COTIZACION.modulos.reduce((s, m) => s + m[2], 0) + (withApi ? COTIZACION.apis[2] : 0);
function renderInvest() {
  const rows = COTIZACION.modulos.map(([t, d, p]) => `<tr><td><b>${t}</b><small>${d}</small></td><td class="num">${p ? p.toLocaleString("es-BO") : '<span class="incl">Incluido</span>'}</td></tr>`);
  if (withApi) { const [t, d, p] = COTIZACION.apis; rows.push(`<tr class="opt row-in"><td><b>${t}</b><small>${d}</small></td><td class="num">${p.toLocaleString("es-BO")}</td></tr>`); }
  $("#investBody").innerHTML = rows.join("");
  $("#investTotal").textContent = usd(total());
  const big = $("#investBig");
  big.textContent = usd(total());
  big.classList.remove("bump"); void big.offsetWidth; big.classList.add("bump");
  $("#investBs").textContent = `≈ ${bs(total() * COTIZACION.tc)}`;
  $("#monthly").innerHTML = `
    <li><b>${usd(COTIZACION.soporte)}/mes</b> soporte, monitoreo, ajustes y nuevas respuestas</li>
    <li><b>~USD ${COTIZACION.costoConversacion.toFixed(2)}</b> por conversación de texto</li>
    <li><b>~USD ${COTIZACION.costoMinutoVoz.toFixed(2)}</b> por minuto de voz (IA + telefonía)</li>
    <li>Mensajes de WhatsApp según tarifa de Meta</li>`;
  renderRoi();
}

/* ---------------- Cronograma ---------------- */
function renderTimeline() {
  const s = withApi ? 3 : 0;
  const fases = [
    ["Descubrimiento y diseño", "guiones, tono y reglas", 0, 2],
    ...(withApi ? [["Desarrollo de APIs", "en el sistema de Nexora", 1, 5, true]] : []),
    ["Agente de texto", "WhatsApp, web y redes", 2, 6],
    ["Integración sistema y CRM", "consultas y registro de leads", 3 + s, 7 + s],
    ["Agente de voz", "voz, telefonía y llamadas salientes", 5, 9 + s],
    ["Panel de supervisión", "métricas y toma de control", 6, 9 + s],
    ["Piloto y salida en vivo", "con acompañamiento", 9 + s, 10 + s],
  ];
  const W = 10 + s;
  $("#totalWeeks").textContent = `${W} semanas`;
  $("#kWeeks").textContent = `${W} sem`;
  const tl = $("#timeline");
  tl.innerHTML = fases.map(([t, d, a, b, opt]) => `
    <div class="tl-row"><div><b>${t}</b><small>${d}</small></div>
      <div class="tl-track"><div class="tl-bar${opt ? " opt" : ""}" style="left:${(a / W) * 100}%;width:${((b - a) / W) * 100}%">sem ${a + 1}–${b}</div></div>
    </div>`).join("");
  if (tl.classList.contains("in")) { tl.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => tl.classList.add("in"))); }
}

/* ---------------- ROI ---------------- */
const inputs = ["Q", "Lost", "Conv", "Margin"];
function renderRoi() {
  const q = +$("#iQ").value, lost = +$("#iLost").value / 100, conv = +$("#iConv").value / 100, margin = +$("#iMargin").value;
  $("#oQ").textContent = q.toLocaleString("es-BO");
  $("#oLost").textContent = Math.round(lost * 100) + "%";
  $("#oConv").textContent = (conv * 100).toLocaleString("es-BO") + "%";
  $("#oMargin").textContent = usd(margin);
  const recovered = q * lost;
  const sales = recovered * conv;
  const gain = sales * margin;
  const ops = COTIZACION.soporte + q * (1 - COTIZACION.shareVoz) * COTIZACION.costoConversacion + q * COTIZACION.shareVoz * COTIZACION.minPorLlamada * COTIZACION.costoMinutoVoz;
  const net = gain - ops;
  $("#rSales").textContent = "+" + sales.toLocaleString("es-BO", { maximumFractionDigits: 1 });
  $("#rSalesNote").textContent = `${Math.round(recovered).toLocaleString("es-BO")} consultas recuperadas al mes`;
  $("#rMargin").textContent = usd(gain);
  $("#rMarginNote").textContent = `operación estimada: ${usd(ops)}/mes`;
  if (net <= 0) $("#rPayback").textContent = "—";
  else { const m = total() / net; $("#rPayback").textContent = m < 1 ? `${Math.max(1, Math.ceil(m * 30))} días` : `${m.toLocaleString("es-BO", { maximumFractionDigits: 1 })} meses`; }
}
inputs.forEach((k) => $("#i" + k).addEventListener("input", renderRoi));

/* ---------------- Demo ---------------- */
const TEXT_SCRIPT = [
  ["meta", "Saludo", "Neutral", "—"],
  ["user", "Hola, quiero info de paneles solares para mi casa 🙂"],
  ["log", "get", "GET /clientes?telefono=+591 7•••• 321", "404 · cliente nuevo"],
  ["bot", "¡Hola! Soy el asesor virtual de Nexora ☀️ Con gusto te ayudo. ¿Cuánto pagas de luz al mes, aproximadamente? También puedes enviarme una foto de tu factura."],
  ["meta", "Cotización solar", "Interesado", "Nuevo lead"],
  ["user", "Unos 650 Bs al mes, vivo en Santa Cruz"],
  ["log", "ai", "Cálculo: 650 Bs ≈ 720 kWh/mes · HSP 4,8", "sistema sugerido 5,4 kWp"],
  ["log", "get", "GET /productos?tipo=kit&potencia=5.4", "Kit On-Grid 5,4 kWp · stock 12"],
  ["card", "<b>Kit sugerido: On-Grid 5,4 kWp</b><br>10 paneles 545 W · inversor 5 kW<br>Ahorro estimado: <b>~90% de tu factura</b><br>Precio referencial: <b>Bs 31.500</b> instalado"],
  ["bot", "Con ese consumo te recomiendo este sistema. Se paga solo en unos 4 años y los paneles tienen 25 años de garantía. ¿Te gustaría una visita técnica gratuita para medir tu techo?"],
  ["user", "Sí, ¿pueden el sábado en la mañana?"],
  ["log", "get", "GET /agenda/disponibilidad?dia=sábado", "09:00 · 11:00 libres"],
  ["bot", "Tengo libre el sábado a las 9:00 o a las 11:00. ¿Cuál prefieres? ¿Y a nombre de quién la registro?"],
  ["user", "A las 9, a nombre de Carla Rojas"],
  ["log", "post", "POST /agenda/visitas", "201 · visita #4821 sábado 09:00"],
  ["log", "post", "POST /leads", "201 · Carla Rojas · 5,4 kWp · Santa Cruz"],
  ["meta", "Agendar visita", "Muy positivo", "Visita técnica"],
  ["bot", "¡Listo, Carla! ✅ Visita confirmada el sábado a las 9:00. El viernes te envío un recordatorio con el nombre del técnico. ¿Algo más en que te ayude?"],
];
const VOICE_SCRIPT = [
  ["meta", "Llamada entrante", "Neutral", "—"],
  ["log", "get", "GET /clientes?telefono=+591 7•••• 118", "200 · Jorge Méndez · pedido #1093"],
  ["bot", "Buenas tardes, don Jorge, le habla el asistente de Nexora. ¿En qué le puedo ayudar?"],
  ["user", "Hola, quería saber cuándo me instalan los paneles que compré."],
  ["meta", "Estado de pedido", "Ansioso", "Cliente activo"],
  ["log", "get", "GET /pedidos/1093", "en bodega · instalación: jueves 14:00"],
  ["bot", "Su pedido ya está en nuestra bodega. La instalación está programada para este jueves a las dos de la tarde. ¿Le queda bien ese horario?"],
  ["user", "Sí, perfecto. Y ¿me pueden agregar una batería?"],
  ["log", "get", "GET /productos?tipo=bateria&compatible=inv-5kw", "Batería LiFePO4 5 kWh · stock 6"],
  ["bot", "Claro. Para su inversor es compatible una batería de litio de 5 kilovatios hora, le da respaldo de unas 6 horas de noche. Le envío la cotización por WhatsApp y un asesor lo confirma hoy mismo."],
  ["log", "post", "POST /cotizaciones", "201 · COT-7712 enviada por WhatsApp"],
  ["log", "post", "PATCH /leads/3340", "upsell batería · resumen de llamada guardado"],
  ["meta", "Venta adicional", "Muy positivo", "Oportunidad: batería"],
  ["user", "Excelente, muchas gracias."],
  ["bot", "A usted, don Jorge. ¡Que tenga una linda tarde!"],
];

let runId = 0, mode = "text", tStart = 0;
const chat = $("#chatBody"), con = $("#consoleBody");
const stamp = () => { const s = Math.floor((performance.now() - tStart) / 1000); return `00:${String(s).padStart(2, "0")}`; };

function addLog(verb, text, res) {
  const label = (text.match(/^(GET|POST|PATCH) /) || [0, "IA"])[1];
  const el = document.createElement("div");
  el.className = "log";
  el.innerHTML = `<time>${stamp()}</time><div><span class="verb ${verb}">${label}</span>${text.replace(/^(GET|POST|PATCH) /, "")}<span class="res">→ ${res}</span></div>`;
  con.appendChild(el); con.scrollTop = con.scrollHeight;
}
function setMeta(i, s, st) { $("#cIntent").textContent = i; $("#cSent").textContent = s; $("#cStage").textContent = st; }

/* waveform */
const wave = $("#wave");
wave.innerHTML = "<i></i>".repeat(28);
let speaking = false;
setInterval(() => wave.querySelectorAll("i").forEach((b, k) => {
  b.style.height = speaking ? 6 + Math.abs(Math.sin(performance.now() / 120 + k)) * 40 * Math.random() + "px" : "6px";
}), 110);

async function play() {
  const id = ++runId;
  chat.innerHTML = ""; con.innerHTML = ""; setMeta("—", "—", "—");
  tStart = performance.now();
  const voice = mode === "voice";
  $("#chatBody").hidden = voice; $("#voiceBody").hidden = !voice;
  $("#chatStatus").textContent = voice ? "llamada en curso" : "en línea";
  $("#vCaption").innerHTML = "";
  const clock = voice ? setInterval(() => { if (id === runId) $("#vTime").textContent = stamp(); }, 500) : null;
  for (const step of voice ? VOICE_SCRIPT : TEXT_SCRIPT) {
    if (id !== runId) break;
    const [k, ...a] = step;
    if (k === "meta") { setMeta(...a); continue; }
    if (k === "log") { await sleep(500); if (id !== runId) break; addLog(...a); continue; }
    const text = a[0];
    if (voice) {
      await sleep(600); if (id !== runId) break;
      speaking = true;
      const cap = $("#vCaption");
      cap.innerHTML = `<em class="${k === "user" ? "user" : "bot"}">${k === "user" ? "Cliente" : "Agente Nexora"}</em><span></span>`;
      const span = cap.querySelector("span");
      for (const w of text.split(" ")) { if (id !== runId) break; span.textContent += w + " "; await sleep(110); }
      speaking = false;
      await sleep(500);
    } else {
      if (k !== "user") {
        const t = document.createElement("div"); t.className = "typing"; t.innerHTML = "<i></i><i></i><i></i>";
        chat.appendChild(t); chat.scrollTop = chat.scrollHeight;
        await sleep(Math.min(1800, 500 + text.length * 12)); t.remove();
      } else await sleep(1100);
      if (id !== runId) break;
      const m = document.createElement("div");
      m.className = "msg " + (k === "user" ? "user" : "bot") + (k === "card" ? " card-msg" : "");
      const now = new Date();
      m.innerHTML = `${text}<small>${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}${k === "user" ? " ✓✓" : ""}</small>`;
      chat.appendChild(m); chat.scrollTop = chat.scrollHeight;
    }
  }
  if (clock) clearInterval(clock);
  speaking = false;
}

document.querySelector(".demo-tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.mode) { mode = b.dataset.mode; document.querySelectorAll(".demo-tabs [data-mode]").forEach((x) => x.classList.toggle("on", x === b)); }
  play();
});
const demoIo = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); demoIo.disconnect(); } }, { threshold: 0.3 });
demoIo.observe($(".demo-grid"));

/* timeline bars: animate when visible */
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); o.disconnect(); } }), { threshold: 0.2 }).observe($("#timeline"));

/* ---------------- KPIs count-up ---------------- */
document.querySelectorAll("[data-count]").forEach((el) => {
  const end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
  const t0 = performance.now();
  const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
});

/* ---------------- Hero: red de partículas ---------------- */
(function field() {
  const cv = $("#nxField"), ctx = cv.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, pts;
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: Math.min(90, Math.floor(W * H / 14000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, o: Math.random() < .35,
    }));
  };
  resize(); addEventListener("resize", resize);
  (function frame() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.strokeStyle = `rgba(79,179,255,${(1 - d / 130) * .18})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const p of pts) { ctx.fillStyle = p.o ? "rgba(255,140,50,.8)" : "rgba(79,179,255,.8)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.o ? 1.8 : 1.4, 0, 7); ctx.fill(); }
    requestAnimationFrame(frame);
  })();
})();

renderApi();
