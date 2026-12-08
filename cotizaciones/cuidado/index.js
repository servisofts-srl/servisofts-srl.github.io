/* ==========================================================
   COT-2026-004 · Plataforma web de cuidado y asistencia a domicilio
   1) COTIZACION → ítems, importes en bolivianos, hitos y cronograma
   2) Contenido de la propuesta (secciones estáticas)
   3) Demo por rol (datos y tarifas de ejemplo, en memoria)
   ========================================================== */

const COTIZACION = {
  moneda: "Bs",
  items: [                    // importes en bolivianos
    ["Análisis y diseño funcional", "Procesos, reglas de negocio, pantallas y estructura de datos", 3480],
    ["Sitio web público", "Inicio, nosotros, servicios, cómo funciona, contacto y preguntas frecuentes", 4524],
    ["Portal de clientes y gestión de pacientes", "Cuenta, pacientes, solicitudes, historial de servicios y pagos", 7656],
    ["Portal del personal de atención", "Postulación, documentos, disponibilidad y servicios asignados", 6960],
    ["Panel administrativo", "Clientes, pacientes, personal, servicios, tarifas, zonas, reportes y permisos", 9048],
    ["Gestión de solicitudes, agenda y asignaciones", "Seguimiento por estado, agenda y asignación manual de personal", 7308],
    ["Integración de pagos QR dinámico", "Generación del QR, confirmación del proveedor e historial de pagos", 6960],
    ["Pruebas, implementación y puesta en marcha", "Pruebas integrales, despliegue inicial e inducción", 4176],
  ],
  hitos: [                    // [hito, porcentaje]
    ["A la aprobación de la propuesta e inicio del proyecto", 40],
    ["Con la entrega de los módulos principales para revisión", 30],
    ["Con la entrega final y puesta en marcha", 30],
  ],
  fases: [                    // [etapa, actividades, semana de inicio, duración máxima, rango]
    ["1. Análisis y diseño", "Procesos, reglas de negocio, pantallas y datos", 0, 2, "1–2 sem"],
    ["2. Desarrollo de portales", "Sitio público, clientes, pacientes y personal", 2, 4, "3–4 sem"],
    ["3. Administración y operación", "Panel, agenda, solicitudes y asignaciones", 6, 3, "2–3 sem"],
    ["4. Integración QR", "Proveedor, generación y confirmación de pagos", 9, 2, "1–2 sem"],
    ["5. Pruebas y despliegue", "Pruebas integrales, ajustes y puesta en marcha", 11, 2, "1–2 sem"],
  ],
};

/* ---------------- utilidades ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// 50112 → "50.112" · 20044.8 → "20.044,80"
const nf = (n) => {
  const [ent, dec] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split(".");
  return ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (dec ? "," + dec : "");
};
const money = (n) => `${COTIZACION.moneda} ${nf(n)}`;
const toast = (m, t) => window.SS && SS.toast(m, t);
const li = (arr) => arr.map((x) => `<li>${x}</li>`).join("");

/* ==========================================================
   Propuesta (secciones estáticas)
   ========================================================== */
(function renderPropuesta() {
  const total = COTIZACION.items.reduce((a, i) => a + i[2], 0);
  $("#kTotal").textContent = money(total);

  const servicios = [
    ["🧓", "Cuidado de adultos mayores", "Acompañamiento y apoyo en actividades cotidianas, alimentación, paseos autorizados, rutinas y asistencia según las indicaciones registradas.",
      ["Nombre completo y edad", "Necesidades o condiciones relevantes, declaradas por el cliente", "Actividades: alimentación, acompañamiento y paseos", "Zonas o lugares autorizados para paseos", "Horarios, rutinas y domicilio del servicio", "Observaciones e indicaciones adicionales"]],
    ["🧒", "Cuidado de niños (niñera)", "Cuidado infantil, alimentación y meriendas, juegos, lectura, apoyo con tareas, rutinas de descanso e indicaciones de los responsables.",
      ["Nombre completo y edad", "Alimentación, meriendas y horarios", "Juegos, lectura, tareas y actividades recreativas", "Rutinas de descanso e higiene", "Alergias o alertas informadas por el responsable", "Dirección y observaciones especiales"]],
    ["🤱", "Madres gestantes o en lactancia", "Acompañamiento y apoyo no clínico durante el embarazo, el posparto y la lactancia, según la etapa y el tipo de asistencia solicitado.",
      ["Nombre completo y edad", "Etapa: embarazo, posparto o lactancia", "Semanas de gestación o fecha de parto, si corresponde", "Tipo de apoyo y actividades requeridas", "Horarios, domicilio y observaciones", "Información que la usuaria decida comunicar"],
      [["Embarazo", "acompañamiento, tareas cotidianas ligeras, preparación de alimentos y acompañamiento a citas cuando se acuerde."],
       ["Posparto", "rutinas del recién nacido, cambio de pañales, organización de los elementos del bebé y apoyo para el descanso de la madre."],
       ["Lactancia", "rutinas de alimentación, organización de horarios y conservación de leche extraída, según indicaciones profesionales."]]],
  ];
  $("#servGrid").innerHTML = servicios.map(([e, t, d, datos, etapas], i) => `
    <article class="card card-hover serv reveal" style="transition-delay:${i * 50}ms">
      <div class="icon-badge">${e}</div><h3>${t}</h3><p>${d}</p>
      <h4>Ficha del paciente</h4><ul>${li(datos)}</ul>
      ${etapas ? `<div class="stages">${etapas.map(([n, x]) => `<div><b>${n}:</b> ${x}</div>`).join("")}</div>` : ""}
    </article>`).join("");

  const portales = [
    ["🌐", "Sitio web público", "Público", "Presenta el negocio y da acceso a la plataforma.",
      ["Inicio, Nosotros y Servicios", "Cómo funciona el proceso de solicitud y contratación", "«Quiero contratar»: registro o inicio de sesión del cliente", "«Quiero trabajar»: registro del personal interesado", "Contacto y preguntas frecuentes", "Diseño adaptable a computadora, tablet y celular"]],
    ["👪", "Portal del cliente", "Familias", "La familia crea su cuenta, registra a sus pacientes y solicita servicios.",
      ["Registro de cuenta e inicio y cierre de sesión", "Edición de datos personales y medios de contacto", "Uno o varios pacientes por cuenta", "Solicitud con tipo de servicio, paciente, fecha, hora, duración y modalidad", "Precio calculado antes del pago y código único de solicitud", "Historial de servicios y pagos, y datos del personal asignado"]],
    ["🩺", "Portal del personal de atención", "Personal", "El personal postula y, una vez aprobado, gestiona sus servicios asignados.",
      ["Registro con datos personales, fotografía y documento de identidad", "Formación, experiencia, especialidades y servicios habilitados", "Carga de certificados y documentación de respaldo", "Zonas de cobertura y disponibilidad horaria", "Aceptación o rechazo de asignaciones, según las reglas del negocio", "Dirección, horario e indicaciones; actualización de estado y finalización"]],
    ["🗂️", "Panel administrativo", "Empresa", "La empresa administra toda la operación desde un solo lugar.",
      ["Indicadores generales de la operación", "Revisión y aprobación de postulaciones del personal", "Asignación manual de personal a cada solicitud", "Agenda de servicios por fecha y horario", "Tarifas, modalidades y zonas de cobertura configurables", "Reportes, usuarios y permisos por rol"]],
  ];
  $("#portalGrid").innerHTML = portales.map(([e, t, k, d, l], i) => `
    <article class="card card-hover feat reveal" style="transition-delay:${i * 50}ms">
      <span class="chip">${k}</span><div class="icon-badge">${e}</div><h3>${t}</h3><p>${d}</p><ul>${li(l)}</ul></article>`).join("");

  const modulos = [
    ["Dashboard", "Indicadores de clientes, pacientes, personal, solicitudes y pagos"],
    ["Clientes", "Consulta, registro, edición y administración de cuentas"],
    ["Pacientes", "Consulta y administración, con acceso restringido por permisos"],
    ["Personal", "Postulaciones, aprobación, documentación, especialidades y disponibilidad"],
    ["Servicios", "Configuración de servicios, descripciones y condiciones"],
    ["Solicitudes", "Seguimiento, filtros por estado y asignación manual de personal"],
    ["Agenda", "Servicios programados por fecha y horario"],
    ["Zonas de cobertura", "Zonas donde se prestan los servicios"],
    ["Tarifas", "Precios y modalidades de duración"],
    ["Pagos", "Transacciones, estados, referencias e historial"],
    ["Reportes", "Solicitudes, servicios realizados, cancelaciones y pagos"],
    ["Usuarios y permisos", "Accesos según los roles habilitados"],
  ];
  $("#modGrid").innerHTML = modulos.map(([t, d]) => `<div class="mod"><b>${t}</b><small>${d}</small></div>`).join("");

  const pasos = [
    ["Cliente", "Crea su cuenta y registra al paciente."],
    ["Cliente", "Elige uno de los tres servicios disponibles."],
    ["Cliente", "Completa fecha, horario, duración, domicilio y actividades requeridas."],
    ["Sistema", "Calcula el precio y genera el QR dinámico."],
    ["Cliente", "Realiza el pago desde su aplicación bancaria."],
    ["Sistema", "Recibe y valida la confirmación del proveedor."],
    ["Administración", "Ve la solicitud pagada en el panel administrativo."],
    ["Administración", "Revisa la disponibilidad y asigna manualmente al personal."],
    ["Personal", "Consulta y gestiona el servicio asignado."],
    ["Sistema", "Al finalizar, el servicio queda registrado en el historial."],
  ];
  $("#stepsGrid").innerHTML = pasos.map(([quien, t], i) =>
    `<div class="step"><span class="step-n">${i + 1}</span><p>${t}</p><span class="chip">${quien}</span></div>`).join("");

  $("#payFlow").innerHTML = [
    "El cliente completa la solicitud y el sistema calcula el importe.",
    "La plataforma solicita al proveedor un QR dinámico por el monto correspondiente.",
    "El cliente ve el QR y paga desde su aplicación bancaria compatible.",
    "El proveedor comunica el resultado mediante una notificación segura (por ejemplo, webhook), si está disponible.",
    "El sistema valida la referencia, el importe y el estado de la transacción.",
    "Con el pago confirmado, la solicitud pasa automáticamente a pagada y queda lista para la asignación.",
    "Si el pago no se confirma dentro del plazo definido, la solicitud o el QR pueden pasar a vencido, según las reglas acordadas.",
  ].map((x) => `<li><span>${x}</span></li>`).join("");
  $("#payStates").innerHTML = ["Pendiente", "En validación", "Pagado", "Rechazado", "Vencido"].map((x) => `<span class="chip">${x}</span>`).join("");
  $("#payFeats").innerHTML = li([
    "QR dinámico por operación, con referencia única asociada a la solicitud",
    "Importe y vigencia del QR a la vista del cliente",
    "Recepción y procesamiento de notificaciones del proveedor, cuando la API lo permita",
    "Validación para no registrar dos veces una misma transacción",
    "Registro de los datos básicos de la operación para auditoría y consulta",
    "Historial de pagos en el portal del cliente y en el panel administrativo",
  ]);

  $("#techList").innerHTML = li([
    "Aplicación web responsive, accesible desde navegadores modernos",
    "Arquitectura cliente-servidor con base de datos centralizada",
    "Autenticación y control de acceso por roles",
    "Permisos separados para clientes, personal y administradores",
    "Almacenamiento controlado de documentos y archivos adjuntos",
    "Validaciones de formularios y manejo de estados de solicitudes y pagos",
    "Registro de eventos relevantes para trazabilidad",
    "Pruebas funcionales y corrección de incidencias dentro del alcance aprobado",
    "Despliegue inicial en el entorno de hosting acordado",
  ]);
  $("#delivList").innerHTML = li([
    "Plataforma web desarrollada conforme al alcance aprobado",
    "Sitio público y portales de cliente, personal y administración",
    "Módulo de solicitudes, agenda y asignación manual",
    "Integración QR dinámico con el proveedor acordado, sujeta a disponibilidad técnica",
    "Base de datos y estructura de configuración del sistema",
    "Despliegue inicial en el servidor o hosting definido",
    "Sesión de inducción funcional para los usuarios administradores",
    "Período de garantía para corregir errores atribuibles al desarrollo, según el contrato",
  ]);

  const weeks = Math.max(...COTIZACION.fases.map((f) => f[2] + f[3]));
  $("#timeline").innerHTML =
    `<div class="tl-weeks"><div></div><div>${Array.from({ length: weeks + 1 }, (_, i) => `<span>S${i}</span>`).join("")}</div></div>` +
    COTIZACION.fases.map(([t, s, start, dur, rango]) => `
      <div class="tl-row"><div><b>${t}</b><small>${s}</small></div>
        <div class="tl-track"><div class="tl-bar" style="left:${(start / weeks) * 100}%;width:${(dur / weeks) * 100}%">${rango}</div></div></div>`).join("");

  $("#investBody").innerHTML = COTIZACION.items.map(([t, d, v]) =>
    `<tr><td>${t}<small>${d}</small></td><td class="num">${money(v)}</td></tr>`).join("");
  $("#investTotal").textContent = money(total);
  $("#investBig").textContent = money(total);
  $("#pagoBody").innerHTML = COTIZACION.hitos.map(([h, p]) =>
    `<tr><td>${p}%<small>${h}</small></td><td class="num">${money(total * p / 100)}</td></tr>`).join("");
  $("#pagoTotal").textContent = money(total);

  $("#exclList").innerHTML = li([
    "Aplicaciones móviles nativas para Android o iOS",
    "Seguimiento GPS en tiempo real del personal",
    "Asignación automática por distancia, puntuación o algoritmos de disponibilidad",
    "Chat en tiempo real entre cliente y personal",
    "Pasarelas o proveedores de pago adicionales al proveedor QR acordado",
    "Comisiones bancarias, costos por transacción, licencias o tarifas de terceros",
    "Facturación electrónica o integración tributaria",
    "Integraciones con sistemas externos no descritas en esta propuesta",
    "Hosting, dominio, certificados, correo transaccional o infraestructura de terceros, salvo acuerdo expreso",
    "Carga masiva de información histórica o digitalización de expedientes",
    "Asesoramiento legal, médico o clínico, y certificación de personal",
    "Nuevos módulos o cambios sustanciales de alcance posteriores a la aprobación",
  ]);
  $("#respList").innerHTML = li([
    "Proporcionar nombre comercial, logotipo, textos, imágenes y datos institucionales",
    "Definir tarifas, modalidades de duración, horarios, zonas de cobertura, políticas de cancelación y reglas de asignación",
    "Definir los requisitos de validación y documentación del personal",
    "Determinar el alcance profesional de cada servicio y verificar las habilitaciones del personal",
    "Proporcionar la cuenta y las credenciales del banco o proveedor QR, y gestionar autorizaciones y pruebas",
    "Revisar y aprobar oportunamente los entregables y las pruebas de cada etapa",
    "Definir las políticas de privacidad, consentimiento y tratamiento de datos personales y sensibles",
  ]);
  $("#supList").innerHTML = li([
    "La propuesta corresponde a una primera versión funcional (MVP) de la plataforma web",
    "La asignación de personal es manual, desde el panel administrativo",
    "Los precios y las modalidades de servicio son configurables según las reglas del negocio",
    "La solicitud se considera pagada cuando el proveedor QR confirma la transacción de forma verificable",
    "El personal se asigna después de la confirmación del pago, salvo que el cliente apruebe otra regla operativa",
    "Los cambios fuera del alcance aprobado se evalúan y cotizan por separado",
    "La fecha de inicio se coordina una vez aprobada la propuesta y recibido el anticipo",
  ]);
})();

/* ==========================================================
   Demo por rol (datos y tarifas de ejemplo, en memoria)
   ========================================================== */
const app = $("#app");
const SERV = {
  adulto: { e: "🧓", n: "Adultos mayores", hora: 35, paciente: "Ernesto Rojas, 78 años", nota: "Paseos solo en la plaza del barrio." },
  nino: { e: "🧒", n: "Cuidado de niños", hora: 30, paciente: "Mateo Rojas, 5 años", nota: "Alergia al maní. Siesta a las 14:00." },
  madre: { e: "🤱", n: "Madres", hora: 40, paciente: "Laura Rojas, posparto", nota: "Apoyo con rutinas del recién nacido." },
};
const MODO = {
  horas: { n: "Por horas", h: 4, f: 1 },
  media: { n: "Media jornada", h: 6, f: 0.9 },
  completa: { n: "Jornada completa", h: 10, f: 0.8 },
};
const PERSONAL = ["María Condori", "Rosa Vargas"];
const ESTADO = {
  pendiente: ["Pago pendiente", "warn"], pagada: ["Pagada", "ok"], asignada: ["Asignada", "info"],
  confirmada: ["Confirmada", "info"], curso: ["En curso", "warn"], finalizada: ["Finalizada", "dim"],
};
const precio = (s, m) => Math.round(SERV[s].hora * MODO[m].h * MODO[m].f);

const D = {
  role: "cliente",
  paso: "form",               // form | qr | lista
  serv: "adulto", modo: "horas",
  actual: null,               // solicitud que se está pagando
  seq: 2042,
  sols: [
    { id: "SOL-2041", serv: "nino", modo: "media", cliente: "Carla Méndez", cuando: "Hoy 14:00", total: precio("nino", "media"), estado: "confirmada", personal: "María Condori", paciente: "Sofía Méndez, 4 años", nota: "Merienda a las 16:00. Apoyo con tareas." },
    { id: "SOL-2040", serv: "madre", modo: "horas", cliente: "Paola Suárez", cuando: "Mañana 09:00", total: precio("madre", "horas"), estado: "pagada", personal: null, paciente: "Paola Suárez, lactancia", nota: "Apoyo con horarios de alimentación." },
  ],
};
const NOTES = {
  cliente: ["Elige el servicio y la modalidad; el paciente ya está registrado en la cuenta.", "Revisa el precio calculado antes de pagar.", "Paga con el QR dinámico: la solicitud pasa a «Pagada» cuando el proveedor confirma."],
  admin: ["Las solicitudes pagadas esperan asignación.", "Asigna manualmente al personal disponible.", "Sigue el estado de cada servicio hasta su finalización."],
  personal: ["Acepta la asignación para confirmarla.", "Consulta la dirección, el horario y las indicaciones.", "Marca el inicio y la finalización del servicio."],
};

const topbar = (sub, title, right = "") => `<div class="a-top"><div><small>${sub}</small><h4>${title}</h4></div>${right}</div>`;
const pill = (e) => `<span class="pill ${ESTADO[e][1]}">${ESTADO[e][0]}</span>`;
const solItem = (s, extra = "", quien = "") => `
  <div class="list-item"><div class="row"><span class="ic">${SERV[s.serv].e}</span>
    <div><b>${SERV[s.serv].n} · ${MODO[s.modo].n}</b><small>${s.id} · ${esc(s.cuando)}${quien ? " · " + esc(quien) : ""}</small></div>${pill(s.estado)}</div>${extra}</div>`;

function vCliente() {
  if (D.paso === "qr") {
    const s = D.actual;
    return topbar("Pago de la solicitud", s.id) + `<div class="app-scroll">
      <div class="qr-box"><canvas id="qr" width="29" height="29"></canvas>
        <b>${money(s.total)}</b>
        <small>Referencia ${s.id}-QR · vence en <span class="timer" id="qrTimer">15:00</span></small></div>
      <div class="breakdown">
        <div><span>Servicio</span><b>${SERV[s.serv].n}</b></div>
        <div><span>Modalidad</span><b>${MODO[s.modo].n} · ${MODO[s.modo].h} h</b></div>
        <div><span>Total a pagar</span><b>${money(s.total)}</b></div>
      </div>
      <button class="a-btn" data-act="pagar">Simular pago desde el banco</button>
      <button class="a-btn ghost" data-act="volver">Volver</button>
      <p class="demo-tag">QR de ejemplo: no es un código de pago real.</p>
    </div>`;
  }
  if (D.paso === "lista") {
    const mias = D.sols.filter((s) => s.cliente === "Familia Rojas");
    return topbar("Familia Rojas", "Mis solicitudes") + `<div class="app-scroll">
      ${mias.map((s) => solItem(s, s.personal ? `<div class="auto-msg">🩺 Personal asignado: <b>${esc(s.personal)}</b></div>`
        : s.estado === "pagada" ? `<div class="auto-msg">⏳ Pago confirmado. La administración asignará al personal.</div>` : "")).join("")}
      <button class="a-btn" data-act="nueva">Nueva solicitud</button>
    </div>`;
  }
  const sv = SERV[D.serv], total = precio(D.serv, D.modo);
  return topbar("Familia Rojas", "Nueva solicitud") + `<div class="app-scroll">
    <span class="lbl">Tipo de servicio</span>
    <div class="opts">${Object.entries(SERV).map(([k, v]) =>
      `<button class="opt ${k === D.serv ? "on" : ""}" data-act="serv" data-v="${k}"><span>${v.e}</span><div><b>${v.n}</b><small>${money(v.hora)} por hora</small></div></button>`).join("")}</div>
    <span class="lbl">Paciente</span>
    <div class="list-item"><div class="row"><span class="ic">👤</span><div><b>${sv.paciente}</b><small>${sv.nota}</small></div></div></div>
    <span class="lbl">Modalidad</span>
    <div class="opts c3">${Object.entries(MODO).map(([k, v]) =>
      `<button class="opt ${k === D.modo ? "on" : ""}" data-act="modo" data-v="${k}"><b>${v.n}</b><small>${v.h} horas</small></button>`).join("")}</div>
    <div class="breakdown">
      <div><span>Fecha y hora</span><b>Mañana 08:00</b></div>
      <div><span>Domicilio</span><b>Av. Banzer, 4.º anillo</b></div>
      <div><span>Precio calculado</span><b>${money(total)}</b></div>
    </div>
    <button class="a-btn" data-act="solicitar">Continuar al pago</button>
    <p class="demo-tag">Tarifas de ejemplo: las define el negocio.</p>
  </div>`;
}

function vAdmin() {
  const n = (e) => D.sols.filter((s) => s.estado === e).length;
  const cobrado = D.sols.filter((s) => s.estado !== "pendiente").reduce((a, s) => a + s.total, 0);
  return topbar("Panel administrativo", "Solicitudes") + `<div class="app-scroll">
    <div class="dash"><div><b>${n("pagada")}</b><small>Por asignar</small></div><div><b>${D.sols.length - n("pagada") - n("pendiente") - n("finalizada")}</b><small>En agenda</small></div><div><b>${nf(cobrado)}</b><small>Bs cobrados</small></div></div>
    ${D.sols.map((s, i) => solItem(s,
      s.estado === "pagada" ? `<div class="item-actions">${PERSONAL.map((p) => `<button class="mini-btn ghost" data-act="asignar" data-i="${i}" data-v="${p}">Asignar a ${p.split(" ")[0]}</button>`).join("")}</div>`
      : s.estado === "pendiente" ? `<div class="auto-msg">Esperando la confirmación del proveedor QR.</div>`
      : `<div class="auto-msg">🩺 ${esc(s.personal)} · ${money(s.total)}</div>`, s.cliente)).join("")}
  </div>`;
}

function vPersonal() {
  const mios = D.sols.filter((s) => s.personal);
  const acc = { asignada: ["aceptar", "Aceptar asignación"], confirmada: ["iniciar", "Iniciar servicio"], curso: ["finalizar", "Registrar finalización"] };
  return topbar("Personal de atención", "Mis servicios") + `<div class="app-scroll">
    ${mios.length ? mios.map((s) => {
      const i = D.sols.indexOf(s), a = acc[s.estado];
      return solItem(s, `<div class="auto-msg">👤 ${esc(s.paciente)}<br>📝 ${esc(s.nota)}</div>
        ${a ? `<div class="item-actions"><button class="mini-btn" data-act="${a[0]}" data-i="${i}">${a[1]}</button></div>` : ""}`, s.personal);
    }).join("") : `<p class="empty-s">Aún no tienes servicios asignados.</p>`}
  </div>`;
}

/* QR decorativo (patrón pseudoaleatorio, no escaneable) */
function drawQR(cv, seed) {
  const n = cv.width, c = cv.getContext("2d");
  let x = 0; for (const ch of seed) x = (x * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296);
  c.fillStyle = "#fff"; c.fillRect(0, 0, n, n); c.fillStyle = "#0b1020";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd() > 0.52) c.fillRect(i, j, 1, 1);
  [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([a, b]) => {
    c.fillStyle = "#fff"; c.fillRect(a - 1, b - 1, 9, 9);
    c.fillStyle = "#0b1020"; c.fillRect(a, b, 7, 7);
    c.fillStyle = "#fff"; c.fillRect(a + 1, b + 1, 5, 5);
    c.fillStyle = "#0b1020"; c.fillRect(a + 2, b + 2, 3, 3);
  });
}

let timer = null;
function render(anim = false) {
  clearInterval(timer);
  const prev = $(".app-scroll", app), top = !anim && prev ? prev.scrollTop : 0;
  app.innerHTML = { cliente: vCliente, admin: vAdmin, personal: vPersonal }[D.role]();
  const sc = $(".app-scroll", app);
  if (sc) { sc.scrollTop = top; if (anim) sc.classList.add("screen-in"); }
  $("#roleNotes").innerHTML = li(NOTES[D.role]);
  const cv = $("#qr", app);
  if (cv) {
    drawQR(cv, D.actual.id);
    let t = 15 * 60;
    timer = setInterval(() => {
      const el = $("#qrTimer", app); if (!el || --t < 0) return clearInterval(timer);
      el.textContent = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
    }, 1000);
  }
}

function overlay(html, ms, then) {
  const ov = document.createElement("div");
  ov.className = "overlay";
  ov.innerHTML = `<div><div class="spinner"></div>${html}</div>`;
  app.appendChild(ov);
  setTimeout(() => { ov.remove(); then(); }, ms);
}
function success(title, text) {
  const ov = document.createElement("div");
  ov.className = "overlay";
  ov.innerHTML = `<div><div class="success-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></div><h4>${title}</h4><p>${text}</p><button class="a-btn" data-act="ok">Listo</button></div>`;
  app.appendChild(ov);
}

$("#roleSwitch").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  D.role = b.dataset.role;
  $("#roleSwitch").querySelectorAll("button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
  render(true);
});

app.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const act = b.dataset.act, v = b.dataset.v, s = D.sols[+b.dataset.i];
  if (act === "ok") { b.closest(".overlay").remove(); return; }
  if (act === "serv") { D.serv = v; render(); }
  if (act === "modo") { D.modo = v; render(); }
  if (act === "nueva") { D.paso = "form"; render(true); }
  if (act === "volver") { D.sols = D.sols.filter((x) => x !== D.actual); D.actual = null; D.paso = "form"; render(true); }
  if (act === "solicitar") {
    overlay("<h4>Generando QR dinámico…</h4><p>Importe y referencia únicos</p>", 1100, () => {
      D.actual = { id: `SOL-${D.seq++}`, serv: D.serv, modo: D.modo, cliente: "Familia Rojas", cuando: "Mañana 08:00", total: precio(D.serv, D.modo), estado: "pendiente", personal: null, paciente: SERV[D.serv].paciente, nota: SERV[D.serv].nota };
      D.sols.unshift(D.actual); D.paso = "qr"; render(true);
    });
  }
  if (act === "pagar") {
    overlay("<h4>Validando el pago…</h4><p>Referencia, importe y estado de la transacción</p>", 1500, () => {
      const a = D.actual; a.estado = "pagada"; D.paso = "lista"; render(true);
      success("¡Pago confirmado!", `La solicitud ${a.id} por ${money(a.total)} quedó pagada. Cambia a «Administración» para asignarla.`);
    });
  }
  if (act === "asignar") { s.estado = "asignada"; s.personal = v; render(); toast(`${s.id} asignada a ${v}. Cambia a «Personal» para aceptarla.`, "ok"); }
  if (act === "aceptar") { s.estado = "confirmada"; render(); toast(`Asignación ${s.id} aceptada`, "ok"); }
  if (act === "iniciar") { s.estado = "curso"; render(); toast(`Servicio ${s.id} en curso`); }
  if (act === "finalizar") { s.estado = "finalizada"; render(); toast(`Servicio ${s.id} finalizado y registrado en el historial`, "ok"); }
});

render(true);
