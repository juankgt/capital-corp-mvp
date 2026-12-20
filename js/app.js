/* ============================================================
   CAPITAL Corporación Inmobiliaria — Prototipo (Conexis Corp)
   Simulación 100% local (sin backend) del agente "Sofía":
   FAQ + búsqueda de propiedades + agendar / ver / cancelar /
   reagendar visitas + recordatorios.
   ============================================================ */

(() => {
  "use strict";

  /* ---------------- Datos del conocimiento del agente ---------------- */

  const CAPITAL = {
    nombre: "CAPITAL Corporación Inmobiliaria",
    ciudad: "Santa Cruz de la Sierra, Bolivia",
    telefono: "+591 74166111",
    whatsapp: "+591 74166111",
    whatsappLink: "https://wa.me/59174166111",
    correo: "contacto@capitalcorp.com.bo",
    horario: "Lunes a viernes, de 9:00 a 18:30. Sábados: 9:00 a 13:00. Domingo: cerrado.",
    sofia: "Sofía responde consultas las 24 horas, los 7 días; las visitas se agendan dentro del horario de atención.",
  };

  const PROPERTIES = [
    {
      id: "CC-1001", title: "Casa en condominio cerrado", type: "Casa", operation: "Venta", zone: "Urubó",
      price: 169000, priceLabel: "US$ 169.000",
      area: "144 m² construidos (350 m² de terreno)", beds: 3, baths: 3,
      features: ["Cocina americana", "Jardín amplio", "2 parqueos", "Áreas sociales del condominio"],
      description: "Casa en condominio cerrado en Urubó, con amplio jardín, cocina americana y dos parqueos techados. Ideal para familias que buscan tranquilidad y seguridad cerca del Puente Urubó.",
      img: "img/prop-01-casa-urubo-colina.jpg", brokerId: "camila",
    },
    {
      id: "CC-1002", title: "Casa con piscina y jardín", type: "Casa", operation: "Venta", zone: "Zona Norte",
      price: 340000, priceLabel: "US$ 340.000",
      area: "270 m² construidos (330 m² de terreno)", beds: 3, baths: 3,
      features: ["Piscina", "Churrasquera", "Dependencia de servicio completa", "Parqueo para 2 autos"],
      description: "Casa a pocos metros de la Av. Banzer, con piscina, churrasquera y dependencia de servicio completa. Zona Norte, cerca de colegios y centros comerciales.",
      img: "img/prop-02-casa-norte-banzer.jpg", brokerId: "diego",
    },
    {
      id: "CC-1003", title: "Departamento de lujo, Edificio Santorini", type: "Departamento", operation: "Venta", zone: "Las Palmas",
      price: 610000, priceLabel: "US$ 610.000",
      area: "370 m² (315 m² cubiertos + 55 m² semicubiertos)", beds: 3, baths: 3,
      features: ["2 parqueos y 1 baulera", "Portería y seguridad 24h", "Piscina y jacuzzi", "Salón de eventos"],
      description: "Departamento de un piso completo en el exclusivo Edificio Santorini, Barrio Las Palmas, con 3 dormitorios en suite, 2 parqueos, baulera y amenities de primer nivel.",
      img: "img/prop-03-depto-las-palmas-santorini.jpg", brokerId: "valeria",
    },
    {
      id: "CC-1004", title: "Terreno en condominio con cancha de golf", type: "Terreno", operation: "Venta", zone: "Urubó",
      price: 165000, priceLabel: "US$ 165.000",
      area: "995 m² (dos frentes: 36 m y 32 m)", beds: null, baths: null,
      features: ["Cancha de golf de 18 hoyos", "Piscina y canchas deportivas del condominio", "Clubhouse y restaurante", "Ciclovías internas"],
      description: "Terreno de esquina en condominio con cancha de golf de 18 hoyos en Urubó. Ideal para construir una casa de campo o como inversión a mediano plazo.",
      img: "img/prop-04-terreno-urubo-golf.jpg", brokerId: "fernanda",
    },
    {
      id: "CC-1005", title: "Terreno comercial en esquina", type: "Terreno", operation: "Venta", zone: "Equipetrol",
      price: 502000, priceLabel: "US$ 502.000",
      area: "418 m² (frente 16,3 m, fondo 25,5 m)", beds: null, baths: null,
      features: ["Esquina", "Calle colectora de 16 m", "Zona de alta plusvalía"],
      description: "Terreno de esquina en el Barrio Sirari, Equipetrol, sobre calle colectora. Zona de alta demanda para proyectos residenciales o comerciales.",
      img: "img/prop-05-terreno-equipetrol-sirari.jpg", brokerId: "fernanda",
    },
    {
      id: "CC-1006", title: "Departamento amoblado, Torre Platinum I", type: "Departamento", operation: "Alquiler", zone: "Equipetrol",
      price: 500, priceLabel: "US$ 500 / mes",
      area: "70 m², piso 13", beds: 1, baths: 1,
      features: ["Parqueo techado y baulera", "3 piscinas y jacuzzi", "Gimnasio y cowork", "Seguridad 24h"],
      description: "Departamento amoblado y equipado en Torre Platinum I, Equipetrol Norte, con amenities completos: piscinas, gimnasio, sauna y cowork.",
      img: "img/prop-06-depto-equipetrol-platinum.jpg", brokerId: "rodrigo",
    },
    {
      id: "CC-1007", title: "Departamento amplio, Jardín del Sur", type: "Departamento", operation: "Alquiler", zone: "Zona Sur",
      price: 410, priceLabel: "US$ 410 / mes",
      area: "131 m²", beds: 3, baths: 2,
      features: ["Piscina y salón social", "Churrasquera", "1 parqueo incluido", "Área de lavandería"],
      description: "Departamento amplio de 3 dormitorios en el condominio Jardín del Sur, con piscina, salón social y un parqueo incluido en el alquiler.",
      img: "img/prop-07-depto-zona-sur.jpg", brokerId: "valeria",
    },
    {
      id: "CC-1008", title: "Casa en Urb. Villa Bonita", type: "Casa", operation: "Alquiler", zone: "Urubó",
      price: 640, priceLabel: "US$ 640 / mes",
      area: "310 m²", beds: 4, baths: 3,
      features: ["Garaje para 3 autos", "Jardines interiores y exteriores", "Cocina con isla", "Churrasquera"],
      description: "Casa de 4 dormitorios en la Urb. Villa Bonita, Urubó, con garaje para 3 autos, cocina con isla y amplios jardines.",
      img: "img/prop-08-casa-villa-bonita-urubo.jpg", brokerId: "camila",
    },
    {
      id: "CC-1009", title: "Oficina con depósito", type: "Oficina", operation: "Alquiler", zone: "Zona Oeste",
      price: 875, priceLabel: "US$ 875 / mes",
      area: "200 m² (6 ambientes)", beds: null, baths: 2,
      features: ["3 oficinas con aire acondicionado", "Sala de reuniones amoblada", "Recepción y depósito", "Trifásico y cámaras de seguridad"],
      description: "Oficina con depósito sobre Av. Piraí, zona Oeste, con 3 oficinas climatizadas, sala de reuniones, recepción y depósito independiente.",
      img: "img/prop-09-oficina-zona-oeste.jpg", brokerId: "rodrigo",
    },
    {
      id: "CC-1010", title: "Local comercial en Equipetrol", type: "Local Comercial", operation: "Alquiler", zone: "Equipetrol",
      price: 1000, priceLabel: "US$ 1.000 / mes",
      area: "100 m²", beds: null, baths: 2,
      features: ["Vitrina amplia", "Parqueo exterior", "Aire acondicionado", "Seguridad 24h"],
      description: "Local comercial en Equipetrol con amplia vitrina, aire acondicionado y parqueo exterior. Ideal para showroom o tienda.",
      img: "img/prop-10-local-equipetrol.jpg", brokerId: "rodrigo",
    },
  ];

  const BROKERS = [
    { id: "camila", name: "Camila Rojas", zone: "Urubó", role: "Casas y condominios" },
    { id: "diego", name: "Diego Montaño", zone: "Zona Norte", role: "Casas y departamentos" },
    { id: "valeria", name: "Valeria Áñez", zone: "Las Palmas y Zona Sur", role: "Departamentos" },
    { id: "rodrigo", name: "Rodrigo Suárez", zone: "Equipetrol y Zona Oeste", role: "Oficinas y locales comerciales" },
    { id: "fernanda", name: "Fernanda Paz", zone: "Terrenos e inversión", role: "Terrenos y proyectos de inversión" },
  ];

  const ZONES = ["Urubó", "Zona Norte", "Las Palmas", "Zona Sur", "Equipetrol", "Zona Oeste"];
  const TYPES = ["Casa", "Departamento", "Terreno", "Oficina", "Local Comercial"];

  function brokerOf(property) { return BROKERS.find((b) => b.id === property.brokerId); }
  function propertyById(id) { return PROPERTIES.find((p) => p.id === id); }
  function shortLabel(p) { return `${p.title} · ${p.priceLabel}`; }

  /* ---------------- Utilidades ---------------- */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function normalize(str) {
    return (str || "")
      .toString()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .trim();
  }

  function includesAny(haystack, needles) {
    return needles.some((n) => haystack.includes(n));
  }

  function hashCode(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (Math.imul(h, 31) + str.charCodeAt(i)) >>> 0;
    return h;
  }

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function isoDate(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }

  const DOW = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const MON = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function fmtDate(d) { return `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; }

  // Visitas de lunes a sábado (domingo cerrado)
  function nextVisitDays(n) {
    const out = [];
    const cur = new Date();
    cur.setDate(cur.getDate() + 1);
    while (out.length < n) {
      if (cur.getDay() !== 0) out.push(new Date(cur));
      cur.setDate(cur.getDate() + 1);
    }
    return out;
  }

  function baseSlotsFor(dateIso) {
    const d = new Date(dateIso + "T12:00:00");
    return d.getDay() === 6 ? ["09:00", "10:30", "12:00"] : ["09:00", "10:30", "12:00", "15:00", "16:30", "18:00"];
  }

  function slotsFor(propertyId, dateIso) {
    const base = baseSlotsFor(dateIso);
    const h = hashCode(propertyId + dateIso);
    const removeCount = h % 3; // simula 0, 1 o 2 horarios ya ocupados
    const slots = [...base];
    for (let i = 0; i < removeCount; i++) {
      const idx = (h + i * 7) % slots.length;
      slots.splice(idx, 1);
    }
    const taken = loadVisits()
      .filter((v) => v.propertyId === propertyId && v.date === dateIso && v.status !== "cancelada")
      .map((v) => v.time);
    return slots.filter((s) => !taken.includes(s));
  }

  function resolveChoice(text, options, labelFn = (o) => o) {
    const n = normalize(text);
    let found = options.find((o) => normalize(labelFn(o)) === n);
    if (!found) found = options.find((o) => normalize(labelFn(o)).includes(n) && n.length > 2);
    if (!found) found = options.find((o) => n.includes(normalize(labelFn(o))));
    return found;
  }

  /* ---------------- Persistencia (localStorage, solo en este navegador) ---------------- */

  const STORAGE_KEY = "cc_demo_visitas";

  function loadVisits() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }
  function saveVisits(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

  function newVisitId() {
    const existing = new Set(loadVisits().map((v) => v.id));
    let id;
    do { id = "V-" + Math.floor(100000 + Math.random() * 899999); } while (existing.has(id));
    return id;
  }

  /* ---------------- Toasts (simulan notificaciones de WhatsApp) ---------------- */

  function toast(title, body, ms = 7000) {
    const stack = $("#toastStack");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<strong>${title}</strong>${body}`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 320);
    }, ms);
  }

  /* ================= Motor de chat ================= */

  const chatBody = $("#chatBody");
  const quickRow = $("#chatQuickRow");

  function scrollChatToEnd() { chatBody.scrollTop = chatBody.scrollHeight; }

  function addMsg(text, who = "bot") {
    const div = document.createElement("div");
    div.className = `msg msg--${who}`;
    div.textContent = text;
    chatBody.appendChild(div);
    scrollChatToEnd();
  }

  function addSystemMsg(text) {
    const div = document.createElement("div");
    div.className = "msg msg--system";
    div.textContent = text;
    chatBody.appendChild(div);
    scrollChatToEnd();
  }

  let typingEl = null;
  function showTyping() {
    typingEl = document.createElement("div");
    typingEl.className = "msg--typing";
    typingEl.innerHTML = "<span></span><span></span><span></span>";
    chatBody.appendChild(typingEl);
    scrollChatToEnd();
  }
  function hideTyping() { if (typingEl) { typingEl.remove(); typingEl = null; } }

  function botSay(text, delay = 420) {
    showTyping();
    return new Promise((resolve) => {
      setTimeout(() => {
        hideTyping();
        addMsg(text, "bot");
        resolve();
      }, delay + Math.random() * 280);
    });
  }

  function setQuickReplies(items) {
    quickRow.innerHTML = "";
    items.forEach(({ label, action }) => {
      const b = document.createElement("button");
      b.className = "qr-btn";
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => {
        addMsg(label, "user");
        quickRow.innerHTML = "";
        action();
      });
      quickRow.appendChild(b);
    });
  }

  /* ---------------- Estado de la conversación ---------------- */

  let convo = { flow: null, step: null, data: {} };
  function resetConvo() { convo = { flow: null, step: null, data: {} }; }

  function showMainMenu() {
    resetConvo();
    setQuickReplies([
      { label: "🏠 Propiedades destacadas", action: () => showFeaturedProperties() },
      { label: "🔎 Buscar por tipo o zona", action: () => startPropertySearch() },
      { label: "📅 Agendar una visita", action: () => startBooking() },
      { label: "🗂️ Ver mis visitas", action: () => startLookup() },
      { label: "💬 Servicios y preguntas frecuentes", action: () => listServicesInChat() },
      { label: "☎️ Hablar con un asesor", action: () => handoff() },
    ]);
  }

  function backToMenuBtn() {
    return { label: "⬅️ Volver al menú", action: () => botSay("Claro, ¿en qué más te ayudo?").then(showMainMenu) };
  }

  /* ---------- Propiedades destacadas / búsqueda ---------- */

  function showFeaturedProperties() {
    const featured = PROPERTIES.slice(0, 6);
    botSay("Estas son algunas de nuestras propiedades activas 👇").then(() => {
      setQuickReplies([
        ...featured.map((p) => ({ label: shortLabel(p), action: () => showPropertyInChat(p.id) })),
        { label: "🔎 Buscar por tipo o zona", action: () => startPropertySearch() },
        backToMenuBtn(),
      ]);
    });
  }

  function startPropertySearch(prefill = {}) {
    convo.flow = "search";
    convo.data = { filters: { ...prefill } };
    if (!convo.data.filters.operation) return askSearchOperation();
    if (!convo.data.filters.type) return askSearchType();
    if (!convo.data.filters.zone) return askSearchZone();
    runSearch();
  }

  function askSearchOperation() {
    convo.step = "searchOperation";
    botSay("¿Buscas comprar o alquilar?").then(() => {
      setQuickReplies([
        { label: "Venta", action: () => { convo.data.filters.operation = "Venta"; askSearchType(); } },
        { label: "Alquiler", action: () => { convo.data.filters.operation = "Alquiler"; askSearchType(); } },
        { label: "Cualquiera", action: () => { convo.data.filters.operation = ""; askSearchType(); } },
      ]);
    });
  }

  function askSearchType() {
    convo.step = "searchType";
    botSay("¿Qué tipo de inmueble te interesa?").then(() => {
      setQuickReplies([
        ...TYPES.map((t) => ({ label: t, action: () => { convo.data.filters.type = t; askSearchZone(); } })),
        { label: "Cualquiera", action: () => { convo.data.filters.type = ""; askSearchZone(); } },
      ]);
    });
  }

  function askSearchZone() {
    convo.step = "searchZone";
    botSay("¿Tienes una zona de preferencia?").then(() => {
      setQuickReplies([
        ...ZONES.map((z) => ({ label: z, action: () => { convo.data.filters.zone = z; runSearch(); } })),
        { label: "Cualquiera", action: () => { convo.data.filters.zone = ""; runSearch(); } },
      ]);
    });
  }

  function filterProperties(filters) {
    return PROPERTIES.filter((p) =>
      (!filters.operation || p.operation === filters.operation) &&
      (!filters.type || p.type === filters.type) &&
      (!filters.zone || p.zone === filters.zone)
    );
  }

  function runSearch() {
    const results = filterProperties(convo.data.filters);
    showPropertyResults(results);
  }

  function showPropertyResults(results) {
    if (results.length === 0) {
      botSay("No encontré propiedades activas con esos filtros en esta demo. ¿Quieres probar con otra búsqueda o hablar con un asesor?").then(() => {
        setQuickReplies([
          { label: "🔎 Probar otra búsqueda", action: () => startPropertySearch() },
          { label: "☎️ Hablar con un asesor", action: () => handoff() },
          backToMenuBtn(),
        ]);
      });
      convo.flow = null;
      return;
    }
    botSay(`Encontré ${results.length} propiedad(es):`).then(() => {
      setQuickReplies([
        ...results.map((p) => ({ label: shortLabel(p), action: () => showPropertyInChat(p.id) })),
        { label: "🔎 Nueva búsqueda", action: () => startPropertySearch() },
        backToMenuBtn(),
      ]);
    });
    convo.flow = null;
  }

  function showPropertyInChat(id) {
    const p = propertyById(id);
    if (!p) return showMainMenu();
    const broker = brokerOf(p);
    const resumen = `${p.title} — ${p.priceLabel}\n${p.operation} · ${p.zone} · ${p.type}\n${p.area}` +
      (p.beds ? `\n${p.beds} dormitorio(s), ${p.baths} baño(s)` : "") +
      `\n\n${p.description}\n\nCorredor asignado: ${broker.name} (${broker.role}).`;
    botSay(resumen, 300).then(() => {
      setQuickReplies([
        { label: "📅 Agendar visita", action: () => startBooking({ propertyId: id }) },
        { label: "🔎 Ver otras propiedades", action: () => startPropertySearch() },
        backToMenuBtn(),
      ]);
    });
  }

  /* ---------- Flujo: Agendar visita ---------- */

  function startBooking(prefill = {}) {
    convo.flow = "booking";
    convo.data = { ...prefill };
    if (convo.data.propertyId) return askDate();
    askProperty();
  }

  function askProperty() {
    convo.step = "property";
    const featured = PROPERTIES.slice(0, 6);
    botSay("Perfecto 👍 ¿Para qué propiedad deseas agendar la visita?").then(() => {
      setQuickReplies([
        ...featured.map((p) => ({ label: shortLabel(p), action: () => chooseProperty(p.id) })),
        { label: "Buscar por tipo o zona", action: () => startPropertySearch() },
      ]);
    });
  }

  function chooseProperty(id) {
    convo.flow = "booking";
    convo.data.propertyId = id;
    askDate();
  }

  function askDate() {
    convo.flow = "booking";
    convo.step = "date";
    const dates = nextVisitDays(6);
    convo.data._dateOptions = dates.map((d) => ({ label: fmtDate(d), value: isoDate(d) }));
    botSay("¿Qué día te queda mejor para la visita? Atendemos de lunes a sábado.").then(() => {
      setQuickReplies(convo.data._dateOptions.map((o) => ({ label: o.label, action: () => chooseDate(o) })));
    });
  }

  function chooseDate(opt) {
    convo.data.date = opt.value;
    convo.data.dateLabel = opt.label;
    askTime();
  }

  function askTime() {
    convo.step = "time";
    const slots = slotsFor(convo.data.propertyId, convo.data.date);
    if (slots.length === 0) {
      addSystemMsg("Ese día ya no tiene horarios libres para esta propiedad, elige otra fecha 👇");
      return askDate();
    }
    convo.data._timeOptions = slots;
    botSay(`Estos son los horarios disponibles el ${convo.data.dateLabel}:`).then(() => {
      setQuickReplies(slots.map((t) => ({ label: t, action: () => chooseTime(t) })));
    });
  }

  function chooseTime(time) {
    convo.data.time = time;
    if (convo.data.name && convo.data.phone) return confirmSummary();
    askName();
  }

  function askName() {
    convo.step = "name";
    botSay("¿A nombre de quién reservo la visita? Escribe tu nombre completo 🙂").then(() => {
      setQuickReplies([]);
      $("#chatInput").focus();
    });
  }

  function askPhone() {
    convo.step = "phone";
    botSay("Gracias. ¿A qué número de WhatsApp enviamos la confirmación y los recordatorios?").then(() => {
      setQuickReplies([]);
      $("#chatInput").focus();
    });
  }

  function confirmSummary() {
    convo.step = "confirm";
    const d = convo.data;
    const p = propertyById(d.propertyId);
    const broker = brokerOf(p);
    const resumen = `Revisemos tu visita 📝\n\n` +
      `Propiedad: ${p.title} (${p.zone})\nCorredor: ${broker.name}\nFecha: ${d.dateLabel}\nHora: ${d.time}\n` +
      `Nombre: ${d.name}\nWhatsApp: ${d.phone}`;
    botSay(resumen, 300).then(() => {
      setQuickReplies([
        { label: "✅ Confirmar visita", action: finalizeBooking },
        { label: "✏️ Volver a empezar", action: () => startBooking() },
      ]);
    });
  }

  function finalizeBooking() {
    const d = convo.data;
    const property = propertyById(d.propertyId);
    const broker = brokerOf(property);
    let visits = loadVisits();
    let visit;
    if (d.rescheduleId) {
      visit = visits.find((v) => v.id === d.rescheduleId);
      visit.date = d.date; visit.time = d.time; visit.dateLabel = d.dateLabel; visit.status = "reagendada";
    } else {
      visit = {
        id: newVisitId(), propertyId: property.id, propertyTitle: property.title, zone: property.zone,
        brokerName: broker.name, date: d.date, time: d.time, dateLabel: d.dateLabel,
        name: d.name, phone: d.phone, status: "confirmada", createdAt: new Date().toISOString(),
      };
      visits.push(visit);
    }
    saveVisits(visits);
    renderAdmin();

    const verbo = d.rescheduleId ? "reagendada" : "confirmada";
    botSay(`🎉 ¡Listo! Tu visita quedó ${verbo}.\n\nCódigo: ${visit.id}\n${property.title}\n${visit.dateLabel} a las ${visit.time}\nCorredor: ${broker.name}`).then(() => {
      toast("✅ WhatsApp enviado", `Hola ${visit.name}, tu visita a "${property.title}" con ${broker.name} quedó ${verbo} para el ${visit.dateLabel} a las ${visit.time}. Código ${visit.id}.`);
      setQuickReplies([
        { label: "⏰ Simular recordatorio 24h antes", action: () => simulateReminder(visit.id) },
        { label: "🗂️ Ver mis visitas", action: () => startLookup() },
        backToMenuBtn(),
      ]);
      convo.flow = null;
    });
  }

  function simulateReminder(visitId) {
    const visit = loadVisits().find((v) => v.id === visitId);
    if (!visit) return;
    addSystemMsg("Simulando el recordatorio automático que enviaría el agente 24 horas antes…");
    setTimeout(() => {
      toast("📲 Recordatorio de visita", `${CAPITAL.nombre}: tu visita a "${visit.propertyTitle}" con ${visit.brokerName} es mañana a las ${visit.time}. Responde 1 para confirmar o 2 para cancelar.`, 9000);
    }, 500);
    botSay("Recordatorio enviado ✅ (así se vería en el WhatsApp real del cliente). ¿Algo más?").then(() => setQuickReplies([backToMenuBtn()]));
  }

  /* ---------- Flujo: Ver / cancelar / reagendar visitas ---------- */

  function startLookup() {
    convo.flow = "lookup";
    convo.step = "phone";
    botSay("Dime el número de WhatsApp con el que agendaste, para buscar tus visitas 📱").then(() => {
      setQuickReplies([]);
      $("#chatInput").focus();
    });
  }

  function showLookupResults(phoneRaw) {
    const digits = (s) => (s || "").replace(/\D/g, "");
    const target = digits(phoneRaw);
    const found = loadVisits().filter((v) => digits(v.phone).endsWith(target.slice(-7)) && target.length >= 6);

    if (found.length === 0) {
      botSay("No encontré visitas con ese número en esta demo. ¿Quieres agendar una nueva?").then(() => {
        setQuickReplies([{ label: "📅 Agendar una visita", action: () => startBooking() }, backToMenuBtn()]);
      });
      convo.flow = null;
      return;
    }

    botSay(`Encontré ${found.length} visita(s):\n` + found.map((v) => `• ${v.id} — ${v.propertyTitle}, ${v.dateLabel} ${v.time} (${v.status})`).join("\n")).then(() => {
      const opts = [];
      found.slice(0, 3).forEach((v) => {
        if (v.status !== "cancelada") {
          opts.push({ label: `Cancelar ${v.id}`, action: () => startCancel(v.id) });
          opts.push({ label: `Reagendar ${v.id}`, action: () => startReschedule(v.id) });
        }
      });
      opts.push(backToMenuBtn());
      setQuickReplies(opts);
    });
    convo.flow = null;
  }

  function startCancel(visitId) {
    convo.flow = "cancelConfirm";
    convo.data = { visitId };
    botSay("¿Confirmas que deseas cancelar esta visita?").then(() => {
      setQuickReplies([
        { label: "Sí, cancelar", action: () => doCancel(visitId) },
        { label: "No, mantener mi visita", action: () => botSay("Perfecto, tu visita se mantiene sin cambios 👍").then(showMainMenu) },
      ]);
    });
  }

  function doCancel(visitId) {
    const visits = loadVisits();
    const visit = visits.find((v) => v.id === visitId);
    if (visit) { visit.status = "cancelada"; saveVisits(visits); renderAdmin(); }
    botSay(`Listo, tu visita ${visitId} fue cancelada. Si cambias de opinión, puedo ayudarte a agendar otra cuando quieras.`).then(() => {
      if (visit) toast("❌ WhatsApp enviado", `${CAPITAL.nombre}: tu visita ${visit.id} del ${visit.dateLabel} fue cancelada a tu solicitud.`);
      setQuickReplies([backToMenuBtn()]);
    });
    convo.flow = null;
  }

  function startReschedule(visitId) {
    const visit = loadVisits().find((v) => v.id === visitId);
    if (!visit) return;
    convo.flow = "booking";
    convo.data = { propertyId: visit.propertyId, name: visit.name, phone: visit.phone, rescheduleId: visitId };
    botSay(`Claro, busquemos un nuevo horario para tu visita a "${visit.propertyTitle}".`).then(askDate);
  }

  /* ---------- Respuestas informativas ---------- */

  function listServicesInChat() {
    const items = [
      "Compra y venta",
      "Alquiler",
      "Anticrético",
      "Administración de propiedades",
      "Asesoramiento en inversiones",
      "Formación de corredores",
    ];
    botSay(`Estos son nuestros servicios:\n` + items.map((s) => `• ${s}`).join("\n") + `\n\n¿Sobre cuál quieres saber más, o prefieres ver propiedades?`).then(() => {
      setQuickReplies([
        { label: "📜 ¿Cómo funciona el anticrético?", action: () => sayAnticretico() },
        { label: "🏠 Ver propiedades", action: () => showFeaturedProperties() },
        { label: "🕒 Horarios y contacto", action: () => sayHorarios() },
        backToMenuBtn(),
      ]);
    });
  }

  function sayAnticretico() {
    botSay("El anticrético es una figura habitual en Bolivia: el inquilino entrega al propietario un monto en calidad de garantía por el uso del inmueble durante un plazo pactado, y ese monto se devuelve íntegramente al finalizar el contrato, sin pago mensual de alquiler. Un corredor de CAPITAL te explica las condiciones exactas de cada propiedad disponible en esta modalidad.").then(() => {
      setQuickReplies([{ label: "☎️ Preguntar por WhatsApp", action: handoff }, backToMenuBtn()]);
    });
  }

  function sayZonas() {
    botSay(`Cubrimos estas zonas de ${CAPITAL.ciudad}:\n` + ZONES.map((z) => `• ${z}`).join("\n")).then(() => {
      setQuickReplies([
        ...ZONES.slice(0, 4).map((z) => ({ label: z, action: () => startPropertySearch({ zone: z }) })),
        backToMenuBtn(),
      ]);
    });
  }

  function sayHorarios() {
    botSay(`🕒 ${CAPITAL.horario}\n🤖 ${CAPITAL.sofia}\n\n📍 ${CAPITAL.ciudad}\n☎️ ${CAPITAL.telefono}\n💬 WhatsApp: ${CAPITAL.whatsapp}\n✉️ ${CAPITAL.correo}`).then(() => {
      setQuickReplies([backToMenuBtn()]);
    });
  }

  function handoff() {
    botSay("Te conecto con un corredor humano por WhatsApp. Se abrirá una nueva pestaña 👇").then(() => {
      setQuickReplies([
        { label: "💬 Abrir WhatsApp", action: () => window.open(CAPITAL.whatsappLink, "_blank") },
        backToMenuBtn(),
      ]);
    });
  }

  function ownerFlow() {
    convo.flow = "owner";
    convo.step = "details";
    botSay("Con gusto te ayudamos a publicar o poner en administración tu propiedad. Cuéntame brevemente qué tipo de inmueble es, en qué zona está y si quieres venderlo, alquilarlo o ponerlo en administración.").then(() => {
      setQuickReplies([]);
      $("#chatInput").focus();
    });
  }

  function ownerHandoff() {
    botSay("Gracias, tomé nota 🙌 Un corredor de nuestro equipo de captación te contactará por WhatsApp para continuar con el proceso. Este prototipo no publica propiedades nuevas automáticamente.").then(() => {
      setQuickReplies([
        { label: "💬 Abrir WhatsApp ahora", action: () => window.open(CAPITAL.whatsappLink, "_blank") },
        backToMenuBtn(),
      ]);
    });
    convo.flow = null;
  }

  /* ---------------- Motor de intenciones (texto libre, FAQ) ---------------- */

  function runFAQ(raw) {
    const n = normalize(raw);

    if (includesAny(n, ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "que tal", "hi"]))
      return botSay("¡Hola! 👋 Soy Sofía, la asistente virtual de CAPITAL Corporación Inmobiliaria. ¿En qué te ayudo?").then(showMainMenu);

    if (includesAny(n, ["gracias", "chau", "adios", "hasta luego", "nos vemos"]))
      return botSay("¡Con gusto! Que tengas un lindo día 🙌 Aquí estaré si necesitas algo más.").then(showMainMenu);

    if (includesAny(n, ["horario", "hora atienden", "abren", "cierran", "atienden hoy", "dias de atencion", "estan abiertos"]))
      return sayHorarios();

    if (includesAny(n, ["direccion", "ubicacion", "donde quedan", "donde estan", "como llegar", "zonas", "que zonas cubren"]))
      return sayZonas();

    if (includesAny(n, ["whatsapp", "wasap", "whats app"]))
      return botSay(`Nuestro WhatsApp es ${CAPITAL.whatsapp}.`).then(() => setQuickReplies([{ label: "💬 Abrir WhatsApp", action: () => window.open(CAPITAL.whatsappLink, "_blank") }, backToMenuBtn()]));

    if (includesAny(n, ["telefono", "numero de telefono", "llamar"]))
      return botSay(`☎️ ${CAPITAL.telefono}`).then(() => setQuickReplies([backToMenuBtn()]));

    if (includesAny(n, ["anticretico", "anticredito"]))
      return sayAnticretico();

    if (includesAny(n, ["servicio", "que hacen", "que ofrecen"]))
      return listServicesInChat();

    if (includesAny(n, ["comision", "precio del servicio", "cuanto cobran de comision", "cuanto cuesta el servicio"]))
      return botSay("La comisión depende del tipo de operación y de la propiedad. Un corredor te la confirma por WhatsApp según el caso.").then(() => setQuickReplies([{ label: "💬 Preguntar por WhatsApp", action: handoff }, backToMenuBtn()]));

    if (includesAny(n, ["vender mi", "quiero vender", "tengo una propiedad", "poner en alquiler mi", "alquilar mi propiedad", "soy propietario", "quiero publicar", "administrar mi propiedad"]))
      return ownerFlow();

    if (includesAny(n, ["invertir", "inversionista", "inversion inmobiliaria"]))
      return botSay("Podemos orientarte sobre oportunidades de inversión (terrenos, departamentos para renta, proyectos). ¿Quieres ver terrenos o departamentos disponibles, o hablar directo con nuestra asesora de inversiones?").then(() => {
        setQuickReplies([
          { label: "Ver terrenos", action: () => startPropertySearch({ type: "Terreno" }) },
          { label: "Ver departamentos", action: () => startPropertySearch({ type: "Departamento" }) },
          { label: "☎️ Hablar con un asesor", action: handoff },
          backToMenuBtn(),
        ]);
      });

    const typeMatch = resolveChoice(raw, TYPES);
    if (typeMatch) return startPropertySearch({ type: typeMatch });

    const zoneMatch = resolveChoice(raw, ZONES);
    if (zoneMatch) return startPropertySearch({ zone: zoneMatch });

    if (includesAny(n, ["reagendar", "reprogramar", "cambiar mi visita", "mover mi visita", "cambiar fecha"]))
      return startLookup();

    if (includesAny(n, ["cancelar"]))
      return startLookup();

    if (includesAny(n, ["mis visitas", "ver visita", "estado de mi visita", "mi visita", "ya tengo visita", "mis citas"]))
      return startLookup();

    if (includesAny(n, ["agendar", "visita", "cita", "reservar", "appointment"]))
      return startBooking();

    if (includesAny(n, ["propiedad", "propiedades", "casas", "departamentos", "inmueble", "inmuebles"]))
      return showFeaturedProperties();

    if (includesAny(n, ["asesor", "persona", "humano", "hablar con alguien", "corredor"]))
      return handoff();

    return botSay("No estoy segura de haber entendido 🙏 Puedo ayudarte con propiedades, zonas, servicios, anticrético, o agendar/cancelar/reagendar una visita.").then(showMainMenu);
  }

  /* ---------------- Enrutador de entrada de texto libre ---------------- */

  function handleFreeText(raw) {
    const n = normalize(raw);
    if (includesAny(n, ["menu", "inicio", "volver"]) && !convo.flow) return runFAQ(raw);
    if (includesAny(n, ["menu principal", "cancelar todo"])) { return botSay("Listo, volvemos al inicio.").then(showMainMenu); }

    if (convo.flow === "booking") {
      switch (convo.step) {
        case "name":
          if (raw.trim().length < 2) return botSay("¿Me confirmas tu nombre completo?");
          convo.data.name = raw.trim();
          return askPhone();
        case "phone":
          if (raw.replace(/\D/g, "").length < 7) return botSay("Ese número no parece válido, ¿puedes escribirlo de nuevo? Ej: +591 74166111");
          convo.data.phone = raw.trim();
          return confirmSummary();
        default:
          return runFAQ(raw);
      }
    }

    if (convo.flow === "lookup" && convo.step === "phone") {
      return showLookupResults(raw);
    }

    if (convo.flow === "owner" && convo.step === "details") {
      if (raw.trim().length < 3) return botSay("Cuéntame un poco más: ¿qué tipo de inmueble es y en qué zona está?");
      return ownerHandoff();
    }

    return runFAQ(raw);
  }

  /* ---------------- Panel: apertura, cierre, inicialización ---------------- */

  const chatFab = $("#chatFab");
  const chatPanel = $("#chatPanel");
  const fabBubble = $("#fabBubble");
  const fabDot = $("#fabDot");
  let chatStarted = false;

  function openChat(seedAction) {
    chatPanel.classList.add("is-open");
    fabBubble.classList.add("is-hidden");
    fabDot.classList.add("is-hidden");
    if (!chatStarted) {
      chatStarted = true;
      botSay("¡Hola! Soy Sofía 👋, la asistente virtual de CAPITAL Corporación Inmobiliaria. Puedo mostrarte propiedades, resolver dudas y agendar, reprogramar o cancelar tu visita, las 24 horas.", 500).then(() => {
        if (seedAction) seedAction(); else showMainMenu();
      });
    } else if (seedAction) {
      seedAction();
    }
    $("#chatInput").focus();
  }

  function closeChat() { chatPanel.classList.remove("is-open"); }

  chatFab.addEventListener("click", () => openChat());
  $("#chatClose").addEventListener("click", closeChat);

  $("#chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#chatInput");
    const val = input.value.trim();
    if (!val) return;
    input.value = "";
    addMsg(val, "user");
    handleFreeText(val);
  });

  setTimeout(() => { if (!chatStarted) fabBubble.classList.remove("is-hidden"); }, 2600);
  fabBubble.addEventListener("click", () => openChat());

  [
    ["#btnOpenChatHeader", () => startBooking()],
    ["#btnOpenChatNosotros", () => showMainMenu()],
  ].forEach(([sel, action]) => {
    const el = $(sel);
    if (el) el.addEventListener("click", () => openChat(action));
  });

  /* ---------------- Buscador del hero ---------------- */

  let heroOp = "Venta";
  $$("#searchTabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#searchTabs button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      heroOp = btn.dataset.op;
    });
  });

  $("#btnSearch").addEventListener("click", () => {
    const type = $("#searchType").value;
    const zone = $("#searchZone").value;
    applyGridFilters({ operation: heroOp, type, zone });
    document.getElementById("propiedades").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------------- Render: grid de propiedades ---------------- */

  const propsGrid = $("#propsGrid");
  let gridFilters = { operation: "", type: "", zone: "" };

  function applyGridFilters(next) {
    gridFilters = { ...gridFilters, ...next };
    $$("#filterOp button").forEach((b) => b.classList.toggle("is-active", (b.dataset.op || "") === gridFilters.operation));
    $$("#filterType button").forEach((b) => b.classList.toggle("is-active", (b.dataset.type || "") === gridFilters.type));
    renderPropsGrid();
  }

  function propertyCardHtml(p) {
    const specs = [];
    if (p.beds) specs.push(`${p.beds} dorm.`);
    if (p.baths) specs.push(`${p.baths} baños`);
    specs.push(p.area.split("(")[0].trim());
    return `
      <article class="prop-card fade-up">
        <div class="prop-card__img" data-open-property="${p.id}">
          <span class="prop-card__badge">${p.operation}</span>
          <span class="prop-card__type">${p.type}</span>
          <img src="${p.img}" alt="${p.title}" loading="lazy">
        </div>
        <div class="prop-card__body">
          <span class="prop-card__price">${p.priceLabel}</span>
          <h3 class="prop-card__title" data-open-property="${p.id}">${p.title}</h3>
          <span class="prop-card__zone">📍 ${p.zone}</span>
          <div class="prop-card__specs">${specs.map((s) => `<span>${s}</span>`).join("")}</div>
          <div class="prop-card__actions">
            <button class="btn btn--ghost" data-open-property="${p.id}">Ver detalle</button>
            <button class="btn btn--primary" data-book-property="${p.id}">Agendar visita</button>
          </div>
        </div>
      </article>`;
  }

  function renderPropsGrid() {
    const results = filterProperties(gridFilters);
    propsGrid.innerHTML = results.length
      ? results.map(propertyCardHtml).join("")
      : '<p class="empty-state">No hay propiedades activas con estos filtros en esta demo.</p>';

    $$("[data-open-property]", propsGrid).forEach((el) => {
      el.addEventListener("click", () => openPropertyModal(el.dataset.openProperty));
    });
    $$("[data-book-property]", propsGrid).forEach((el) => {
      el.addEventListener("click", () => openChat(() => startBooking({ propertyId: el.dataset.bookProperty })));
    });
  }

  $("#filterOp").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) applyGridFilters({ operation: btn.dataset.op || "" });
  });
  $("#filterType").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) applyGridFilters({ type: btn.dataset.type || "" });
  });

  renderPropsGrid();

  /* ---------------- Modal: detalle de propiedad ---------------- */

  const propertyOverlay = $("#propertyOverlay");
  const propertyModalBody = $("#propertyModalBody");
  const propertyModalTitle = $("#propertyModalTitle");

  function openPropertyModal(id) {
    const p = propertyById(id);
    if (!p) return;
    const broker = brokerOf(p);
    propertyModalTitle.textContent = p.title;
    const specs = [];
    if (p.beds) specs.push(`${p.beds} dormitorio(s)`);
    if (p.baths) specs.push(`${p.baths} baño(s)`);
    specs.push(p.area);
    propertyModalBody.innerHTML = `
      <img class="property-detail__img" src="${p.img}" alt="${p.title}">
      <div class="property-detail__content">
        <div class="property-detail__price">${p.priceLabel}</div>
        <div class="property-detail__meta">${p.operation} · ${p.zone} · ${p.type}</div>
        <div class="property-detail__specs">${specs.map((s) => `<span>${s}</span>`).join("")}</div>
        <p>${p.description}</p>
        <p><strong>Características:</strong> ${p.features.join(", ")}.</p>
        <div class="property-detail__broker">👤 Corredor asignado: <strong>${broker.name}</strong> — ${broker.role} (${broker.zone})</div>
        <div class="property-detail__actions">
          <button class="btn btn--primary btn--block" id="modalBookBtn">📅 Agendar visita</button>
        </div>
      </div>`;
    $("#modalBookBtn").addEventListener("click", () => {
      closePropertyModal();
      openChat(() => startBooking({ propertyId: p.id }));
    });
    propertyOverlay.classList.add("is-open");
  }
  function closePropertyModal() { propertyOverlay.classList.remove("is-open"); }
  $("#propertyClose").addEventListener("click", closePropertyModal);
  propertyOverlay.addEventListener("click", (e) => { if (e.target === propertyOverlay) closePropertyModal(); });

  /* ---------------- Render: corredores y chips de zona ---------------- */

  const brokersGrid = $("#brokersGrid");
  BROKERS.forEach((b) => {
    const initials = b.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const count = PROPERTIES.filter((p) => p.brokerId === b.id).length;
    const card = document.createElement("div");
    card.className = "broker-card fade-up";
    card.innerHTML = `
      <div class="broker-card__avatar">${initials}</div>
      <h3>${b.name}</h3>
      <span class="broker-card__zone">${b.zone}</span>
      <p>${b.role}. ${count} propiedad(es) activa(s) en esta demo.</p>
    `;
    const btn = document.createElement("button");
    btn.className = "btn btn--secondary";
    btn.textContent = "Ver sus propiedades";
    btn.addEventListener("click", () => { applyGridFilters({ zone: "" }); openChat(() => startPropertySearch()); });
    card.appendChild(btn);
    brokersGrid.appendChild(card);
  });

  const zoneChipGrid = $("#zoneChipGrid");
  ZONES.forEach((z) => {
    const btn = document.createElement("button");
    btn.textContent = z;
    btn.addEventListener("click", () => openChat(() => startPropertySearch({ zone: z })));
    zoneChipGrid.appendChild(btn);
  });

  /* ---------------- Panel admin (demo de "CRM") ---------------- */

  const adminOverlay = $("#adminOverlay");
  const adminBody = $("#adminBody");

  function renderAdmin() {
    const visits = loadVisits().slice().reverse();
    if (visits.length === 0) {
      adminBody.innerHTML = '<p class="empty-state">Todavía no se registró ninguna visita en esta demo. Agenda una con Sofía para verla aquí.</p>';
      return;
    }
    adminBody.innerHTML = visits.map((v) => `
      <div class="appt-row">
        <div class="appt-row__info">
          <strong>${v.id} — ${v.propertyTitle}</strong>
          ${v.brokerName} · ${v.dateLabel} ${v.time}<br>
          ${v.name} · ${v.phone}
        </div>
        <span class="appt-badge appt-badge--${v.status}">${v.status}</span>
      </div>
    `).join("");
  }

  $("#btnOpenAdmin").addEventListener("click", () => { renderAdmin(); adminOverlay.classList.add("is-open"); });
  $("#adminClose").addEventListener("click", () => adminOverlay.classList.remove("is-open"));
  adminOverlay.addEventListener("click", (e) => { if (e.target === adminOverlay) adminOverlay.classList.remove("is-open"); });

  $("#btnResetDemo").addEventListener("click", () => {
    if (confirm("¿Borrar todas las visitas guardadas en esta demo?")) {
      localStorage.removeItem(STORAGE_KEY);
      renderAdmin();
      toast("♻️ Demo reiniciada", "Se borraron las visitas guardadas en este navegador.");
    }
  });

  renderAdmin();

  /* ---------------- Formulario de contacto (demo) ---------------- */

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    toast("✅ Mensaje recibido", "Gracias, un corredor de CAPITAL te contactará pronto. En esta demo también puedes hablar directo con Sofía.");
    e.target.reset();
  });

  /* ---------------- Cosas de interfaz: ribbon, nav móvil, animaciones ---------------- */

  $("#closeRibbon").addEventListener("click", () => $(".demo-ribbon").classList.add("is-hidden"));

  const navToggle = $("#navToggle");
  const mainNav = $("#mainNav");
  navToggle.addEventListener("click", () => {
    const open = mainNav.style.display === "flex";
    mainNav.style.display = open ? "none" : "flex";
    mainNav.style.flexDirection = "column";
    mainNav.style.position = "absolute";
    mainNav.style.top = "100%";
    mainNav.style.left = "0";
    mainNav.style.right = "0";
    mainNav.style.background = "#0d1b21";
    mainNav.style.padding = "14px 24px";
    mainNav.style.boxShadow = "0 10px 20px rgba(0,0,0,.25)";
  });
  $$("#mainNav a").forEach((a) => a.addEventListener("click", () => { if (window.innerWidth <= 760) mainNav.style.display = "none"; }));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("is-visible"); });
  }, { threshold: 0.12 });
  $$(".fade-up").forEach((el) => {
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) return; // ya está en pantalla: queda visible, sin animar
    el.classList.add("will-animate");
    observer.observe(el);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeChat(); adminOverlay.classList.remove("is-open"); closePropertyModal(); }
  });
})();
