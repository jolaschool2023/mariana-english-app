/* ============================================================
   MARIANA XD COOL — AVENTURA DEL INGLÉS
   Motor del juego (aventura por mundos + dificultad adaptativa).
   Requiere: datos-ingles.js
   ============================================================ */
"use strict";

/* ============ Utilidades ============ */
const $  = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const shuffle = arr => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const normaliza = s => String(s).toLowerCase().replace(/[.,!?;:'’"¡¿]/g, "").replace(/\s+/g, " ").trim();
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

/* ============ Guardado local ============ */
const SAVE_KEY = "mariana-xd-cool-ingles-v1";
function nuevoSave() {
  return {
    perfil: null,
    monedas: 50,
    xp: 0,
    totalOk: 0,
    totalErr: 0,
    mejorRacha: 0,
    retosJugados: 0,
    estrellas: {},      // "mundoId-misionIndex" -> 1..3
    diccionario: {},    // en -> { en, es, mundo }
    stats: {},          // mundoId -> { ok, err }
    insignias: [],
    audio: true,
    creado: Date.now()
  };
}
function cargar() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? Object.assign(nuevoSave(), JSON.parse(raw)) : null;
  } catch (e) { return null; }
}
function guardar() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) { /* lleno o bloqueado */ }
}
let P = cargar() || nuevoSave();

/* ============ Perfil y dificultad adaptativa ============ */
const SABE_TEXTOS = [
  { e: "🥚", n: "Nada todavía",  d: "Empiezo desde cero" },
  { e: "🐣", n: "Un poquito",    d: "Sé saludos y colores" },
  { e: "🦜", n: "Bastante",      d: "Entiendo frases y juegos" },
  { e: "🦉", n: "Mucho",         d: "Puedo leer y escuchar bien" }
];
const NIVEL_INFO = {
  1: { nombre: "Fácil",       clase: "adapt-1", emoji: "🟢", desc: "Palabras sueltas y frases cortas (A1)" },
  2: { nombre: "Medio",       clase: "adapt-2", emoji: "🟡", desc: "Frases del día a día, parecidas a las de las películas (A2)" },
  3: { nombre: "Difícil",     clase: "adapt-3", emoji: "🔵", desc: "Oraciones largas, conectores y expresiones típicas (B1)" },
  4: { nombre: "Experto",     clase: "adapt-4", emoji: "🔴", desc: "Frases más largas, detalles afinados y vocabulario preciso (B2)" },
  5: { nombre: "Maestro",     clase: "adapt-5", emoji: "🟣", desc: "Frases complejas con expresiones idiomáticas y contexto (C1)" },
  6: { nombre: "Campeón 🌟",   clase: "adapt-6", emoji: "🌟", desc: "Nivel máximo: frases sofisticadas y mucha expresividad (C2)" }
};
function nivelPorEdadYSaber(edad, sabe) {
  const ageScore = edad <= 8 ? 1 : edad <= 12 ? 2 : 3;
  const sabeScore = [1, 1.7, 2.4, 3][sabe];
  let n = Math.round(0.65 * sabeScore + 0.35 * ageScore);
  if (sabe === 0) n = 1;
  return Math.max(1, Math.min(6, n));
}
function nivelBasePerfil() {
  return P.perfil ? P.perfil.nivel : 1;
}

/* ============ Navegación ============ */
const app = $("#app");
let pantalla = "bienvenida";
let historial = [];
const TITULOS = {
  bienvenida: "🎬 Mariana XD Cool — Aventura del Inglés",
  mapa: "🗺️ Selecciona un mundo",
  mundo: "🌍 Misiones",
  reto: "🎯 Reto en inglés",
  resultado: "🏆 Resultado",
  diccionario: "📖 Mi diccionario",
  insignias: "🏅 Mis insignias",
  progreso: "📊 Mi progreso"
};
function mostrar(nombre, opts) {
  opts = opts || {};
  if (!opts.sinHistorial) historial.push(pantalla);
  pantalla = nombre;
  $("#topbar-title").textContent = TITULOS[nombre] || "Mariana XD Cool";
  $("#btn-volver").hidden = !(historial.length && opts.volver);
  render();
  window.scrollTo({ top: 0 });
}
function volverAtras() {
  const prev = historial.pop();
  mostrar(prev || (P.perfil ? "mapa" : "bienvenida"), { sinHistorial: true });
}
$("#btn-volver").addEventListener("click", volverAtras);
$("#btn-audio").addEventListener("click", () => {
  P.audio = !P.audio; guardar();
  $("#btn-audio").textContent = P.audio ? "🔊" : "🔇";
  toast(P.audio ? "Voz activada 🔊" : "Voz silenciada 🔇");
});
$("#btn-audio").textContent = P.audio ? "🔊" : "🔇";

function actualizarChips() {
  $("#chip-monedas").textContent = "🪙 " + P.monedas;
  $("#chip-estrellas").textContent = "⭐ " + totalEstrellas();
  const niv = nivelJugador();
  $("#chip-xp").textContent = "🏅 Nivel " + niv + " · " + (P.xp % 150) + "/150 XP";
}
function nivelJugador() { return 1 + Math.floor(P.xp / 150); }
function totalEstrellas() { return Object.values(P.estrellas).reduce((a, b) => a + (b || 0), 0); }
function totalPalabras() { return Object.keys(P.diccionario).length; }
function render() {
  actualizarChips();
  switch (pantalla) {
    case "bienvenida":  app.innerHTML = vistaBienvenida();  break;
    case "mapa":        app.innerHTML = vistaMapa();        break;
    case "mundo":       app.innerHTML = vistaMundo();       break;
    case "reto":        app.innerHTML = vistaReto();        if (estadoReto && estadoReto.preguntas[estadoReto.indice].t === "lis") hablar(estadoReto.preguntas[estadoReto.indice].p); break;
    case "resultado":   app.innerHTML = vistaResultado();   break;
    case "diccionario": app.innerHTML = vistaDiccionario(); break;
    case "insignias":   app.innerHTML = vistaInsignias();   break;
    case "progreso":    app.innerHTML = vistaProgreso();    break;
  }
}
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("visible");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("visible"), 2600);
}

/* ============ Voz en inglés (Web Speech API) ============ */
let vozES = null, vozEN = null;
function voces() {
  const vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  vozEN = vs.find(v => /^en[-_]/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  vozES = vs.find(v => /^es[-_]/i.test(v.lang)) || null;
  return vs;
}
if (window.speechSynthesis) {
  voces();
  window.speechSynthesis.onvoiceschanged = voces;
}
function hablar(texto, rate) {
  if (!P.audio || !window.speechSynthesis || !texto) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(texto));
    u.lang = "en-US";
    u.rate = rate || 0.9;
    if (vozEN) u.voice = vozEN;
    window.speechSynthesis.speak(u);
  } catch (e) { /* no hay voz disponible */ }
}

/* ============ Sonidos del juego (Web Audio) ============ */
let audioCtx = null;
function tono(freq, dur, tipo, vol, cuando) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + (cuando || 0);
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = tipo || "sine";
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.18));
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + (dur || 0.18) + 0.05);
  } catch (e) { /* sin audio */ }
}
const SFX = {
  ok:      () => { tono(660, .12, "sine"); tono(990, .2, "sine", .22, .09); },
  bad:     () => { tono(220, .25, "sawtooth", .15); },
  victoria:() => { [523, 659, 784, 1046].forEach((f, i) => tono(f, .28, "sine", .28, i * .13)); },
  copa:    () => { [392, 523, 659, 784].forEach((f, i) => tono(f, .3, "triangle", .3, i * .15)); },
  click:   () => { tono(880, .06, "square", .12); },
  moneda:  () => { tono(1320, .08, "triangle", .2); tono(1760, .12, "triangle", .18, .07); }
};

/* ===================================================================
   PANTALLA: BIENVENIDA / PERFIL
   =================================================================== */
let borrador = { nombre: "", edad: null, sabe: null };
function vistaBienvenida() {
  if (P.perfil) return vistaBienvenidaContinuar();
  const nombre = escapeHTML(borrador.nombre);
  const edadChips = [5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(a =>
    `<button class="edad-chip${borrador.edad === a ? " sel" : ""}" data-edad="${a}" aria-pressed="${borrador.edad === a}">${a}</button>`
  ).join("");
  const sabeChips = SABE_TEXTOS.map((s, i) =>
    `<button class="sabe-chip${borrador.sabe === i ? " sel" : ""}" data-sabe="${i}" aria-pressed="${borrador.sabe === i}">
       <span class="sabe-emoji">${s.e}</span>
       <span class="sabe-nombre">${escapeHTML(s.n)}</span>
       <small>${escapeHTML(s.d)}</small>
     </button>`
  ).join("");
  const puedeEmpezar = borrador.nombre.trim().length >= 2 && borrador.edad !== null && borrador.sabe !== null;
  const plan = puedeEmpezar ? vistaPreviaPlan() : `<p class="explica">👆 Escribe tu nombre, toca tu edad y di cuánto sabes de inglés. Con eso el juego decide exactamente <b>qué debes aprender primero</b> y qué preguntas darte. Después, te irás adaptando: si aciertas, ¡subimos de nivel!</p>`;

  return `
  <section class="tarjeta portada">
    <div class="portada-logo">🎮</div>
    <h1 class="titulo-juego">MARIANA XD COOL<br><span>Aventura del Inglés</span></h1>
    <p class="subtitulo">Aprende inglés con los personajes de <b>Descendants 1–5</b>, <b>Zombies 1–4</b>, <b>High School Musical 1–3</b>, <b>Harry Potter 1–8</b>, <b>Big City Greens</b>, <b>Phineas y Ferb</b>, <b>El Fantasma y Molly McGee</b>, <b>Shakespeare</b> (Romeo y Julieta, Macbeth, Hamlet, La Tempestad, Otelo y El Mercader de Venecia) y el canal <b>Mariana XD Cool</b> con Nina la schnauzer 🐶. ¡Nueve mundos te esperan!</p>

    <form id="form-perfil" class="perfil-box tarjeta" style="background:rgba(255,255,255,.06)" novalidate>
      <h2>👋 ¿Quién eres?</h2>

      <label for="input-nombre">Tu nombre</label>
      <input id="input-nombre" class="campo-texto" type="text" maxlength="24" autocomplete="off" placeholder="Escribe tu nombre o apodo..." value="${nombre}" required>

      <label>¿Qué edad tienes?</label>
      <div class="chips-list" id="edad-chips" role="group" aria-label="Edad">${edadChips}</div>

      <label>¿Cuánto sabes de inglés?</label>
      <div class="chips-list" id="sabe-chips" role="group" aria-label="Nivel de inglés">${sabeChips}</div>

      ${plan}

      <button type="submit" class="btn btn-principal bloque">🚀 ¡Comenzar aventura!</button>
    </form>

    <div class="pers-row">👑🧟🎤⚡🦗🔺👻🎭🎬📖</div>
    <p class="comunidad">Un juego del canal <b>Mariana XD Cool</b> para aprender inglés sin aburrirse.</p>
  </section>`;
}
function vistaPreviaPlan() {
  const n = nivelPorEdadYSaber(borrador.edad, borrador.sabe);
  const info = NIVEL_INFO[n];
  return `
    <div class="plan-box">
      <div class="nivel-titulo">${info.emoji} El juego te pondrá: <b>${info.nombre}</b></div>
      <ul>
        <li><b>Qué aprenderás:</b> ${escapeHTML(info.desc)}.</li>
        <li><b>Empiezas en:</b> los mundos iniciales pensados para ti.</li>
        <li><b>El juego se adapta:</b> si aciertas seguido, el reto sube; si te cuesta, baja. ¡Siempre al justo!</li>
      </ul>
    </div>`;
}
function vistaBienvenidaContinuar() {
  const p = P.perfil;
  const info = NIVEL_INFO[p.nivel];
  const nib = nivelJugador();
  return `
  <section class="tarjeta portada">
    <div class="portada-logo">🎮</div>
    <h1 class="titulo-juego">¡Hola de nuevo, <span>${escapeHTML(p.nombre)}</span>! 👋</h1>
    <p class="subtitulo">Tu reto actual: ${info.emoji} <b>${info.nombre}</b> · 🏅 Nivel ${nib} · ⭐ ${totalEstrellas()} estrellas · 🪙 ${P.monedas} · 📖 ${totalPalabras()} palabras en tu diccionario</p>
    <div class="botones-finales">
      <button class="btn btn-principal" data-accion="continuar">🚀 Seguir jugando</button>
      <button class="btn btn-secundario" data-accion="cambiar-perfil">✏️ Editar mi perfil</button>
      <button class="btn btn-secundario" data-accion="progreso">📊 Ver mi progreso</button>
    </div>
    <div class="pers-row">👑🧟🎤⚡🦗🔺👻🎭🎬📖</div>
  </section>`;
}

/* ===================================================================
   PANTALLA: MAPA DE MUNDOS
   =================================================================== */
function mundoCompletado(m) {
  return m.misiones.every((_, i) => (P.estrellas[m.id + "-" + i] || 0) >= 1);
}
function mundoAbierto(i) {
  if (i <= 0) return true;
  return mundoCompletado(DATOS[i - 1]);
}
function misionAbierta(mundo, iMision) {
  if (iMision === 0) return mundoAbierto(DATOS.indexOf(mundo));
  return (P.estrellas[mundo.id + "-" + (iMision - 1)] || 0) >= 1;
}
function estrellasMundo(m) {
  return m.misiones.reduce((sum, _, i) => sum + (P.estrellas[m.id + "-" + i] || 0), 0);
}
function vistaMapa() {
  const cards = DATOS.map((m, i) => {
    const abierta = mundoAbierto(i);
    const estrellas = estrellasMundo(m);
    const max = m.misiones.length * 3;
    if (!abierta) {
      const previo = DATOS[i - 1];
      return `
      <div class="mundo-card locked" aria-disabled="true" style="--c1:${m.c1};--c2:${m.c2}">
        <span class="mundo-emoji">${m.emoji}</span>
        <span class="mundo-nombre">${escapeHTML(m.nombre)}</span>
        <span class="mundo-tipo">${escapeHTML(m.tipo)}</span>
        <span class="lock-overlay">🔒 Completa “${escapeHTML(previo.nombre)}” para abrir</span>
      </div>`;
    }
    return `
    <button class="mundo-card" data-mundo="${m.id}" style="--c1:${m.c1};--c2:${m.c2}" aria-label="Jugar ${escapeHTML(m.nombre)}">
      <span class="mundo-tag">${estrellas} / ${max} ⭐</span>
      <span class="mundo-emoji">${m.emoji}</span>
      <span class="mundo-nombre">${escapeHTML(m.nombre)}</span>
      <span class="mundo-tipo">${escapeHTML(m.tipo)}</span>
      <span class="mundo-estrellas">${"⭐".repeat(Math.min(estrellas, max)) || "—"}</span>
    </button>`;
  }).join("");

  const pend = (P.reto && P.reto.preguntas && P.reto.preguntas.length) ? P.reto : null;
  const pendiente = pend ? (() => {
    const mp = DATOS.find(x => x.id === pend.mundoId) || DATOS[0];
    const mi = mp.misiones[pend.iMision] || { n: "" };
    return `
    <section class="tarjeta pendiente-card">
      <div class="pendiente-titulo">⏸ <b>Tienes una misión a medias:</b></div>
      <div class="pendiente-desc">${mp.emoji} <b>${escapeHTML(mp.nombre)}</b> · Misión ${pend.iMision + 1} — ${escapeHTML(mi.n)} (${pend.resultados ? pend.resultados.filter(Boolean).length : 0}/5 bien)</div>
      <div class="botones-finales">
        <button class="btn btn-principal" data-accion="continuar-reto">▶ Continuar misión</button>
        <button class="btn btn-secundario btn-borrar" data-accion="abandonar-reto">✖ Abandonar</button>
      </div>
    </section>`;
  })() : "";

  return `
  <div class="cabecera-mapa">
    <h2>¿A dónde viajamos hoy, ${escapeHTML(P.perfil.nombre)}? ✈️</h2>
    <p class="subtitulo">Termina las misiones para ganar estrellas y abrir el siguiente mundo. Tu nivel base es ${NIVEL_INFO[P.perfil.nivel].emoji} ${NIVEL_INFO[P.perfil.nivel].nombre}.</p>
  </div>
  ${pendiente}
  <div class="grid-mundos">${cards}</div>
  <div class="botones-finales" style="margin-top:18px">
    <button class="btn btn-secundario" data-accion="diccionario">📖 Mi diccionario (${totalPalabras()})</button>
    <button class="btn btn-secundario" data-accion="insignias">🏅 Insignias</button>
    <button class="btn btn-secundario" data-accion="progreso">📊 Mi progreso</button>
    <button class="btn btn-secundario" data-accion="editar-perfil">⚙️ Editar perfil</button>
    <button class="btn btn-secundario btn-borrar" data-accion="borrar-progreso" title="Borra estrellas, monedas, XP, diccionario e insignias y vuelve al cuestionario de inicio">🗑️ Borrar</button>
  </div>`;
}

/* ===================================================================
   PANTALLA: MUNDO (personajes + misiones)
   =================================================================== */
let mundoActualId = DATOS[0].id;
function mundoActual() { return DATOS.find(m => m.id === mundoActualId) || DATOS[0]; }
function emojiDePersonaje(mundo, nombre) {
  const p = mundo.chars.find(c => c.n === nombre);
  return p ? p.e : "🎭";
}
function vistaMundo() {
  const m = mundoActual();
  const chars = m.chars.map(c => `
    <div class="personaje-chip">
      <div class="pers-emoji">${c.e}</div>
      <div class="pers-nombre">${escapeHTML(c.n)}</div>
      <div class="pers-rol">${escapeHTML(c.r)}</div>
    </div>`).join("");

  const misiones = m.misiones.map((mi, i) => {
    const abierta = misionAbierta(m, i);
    const est = P.estrellas[m.id + "-" + i] || 0;
    const pers = m.chars[mi.c] || m.chars[0];
    return `
    <div class="mision-card ${abierta ? "" : "bloqueada"} ${est > 0 ? "hecha" : ""}">
      <button class="mision-boton-play" data-mision="${i}" ${abierta ? "" : "disabled"}
        aria-label="${abierta ? "Jugar" : "Bloqueada"}: ${escapeHTML(mi.n)}">${abierta ? "▶" : "🔒"}</button>
      <div class="mision-info">
        <div class="mision-num">MISIÓN ${i + 1} · ${pers.e} ${escapeHTML(pers.n)}</div>
        <div class="mision-nombre">${escapeHTML(mi.n)}</div>
        <div class="mision-desc">"${escapeHTML(mi.h)}"</div>
      </div>
      <div class="mision-estrellas">${"⭐".repeat(est)}${"☆".repeat(3 - est)}</div>
    </div>`;
  }).join("");

  return `
  <section class="tarjeta mundo-intro-card" style="background:linear-gradient(150deg, ${m.c1}dd, ${m.c2}dd); position:relative">
    <span class="mundo-grande">${m.emoji}</span>
    <h2>${escapeHTML(m.nombre)}</h2>
    <p class="subtitulo">${escapeHTML(m.intro)}</p>
    <div class="personajes-fila">${chars}</div>
  </section>
  <div style="height:14px"></div>
  <div class="misiones-col">${misiones}</div>
  <div class="botones-finales" style="margin-top:16px">
    <button class="btn btn-secundario" data-accion="volver-mapa">🗺️ Volver al mapa</button>
  </div>`;
}

/* ===================================================================
   MOTOR DE RETO
   =================================================================== */
let estadoReto = null;
function elegirPreguntas(pool, nivel) {
  const ordenadas = pool
    .map((q, i) => ({ q, diff: Math.abs(q.d - nivel), r: Math.random() }))
    .sort((a, b) => a.diff - b.diff || a.r - b.r)
    .slice(0, Math.min(5, pool.length))
    .map(x => x.q);
  return ordenadas.sort((a, b) => a.d - b.d); // dificultad ascendente
}
function iniciarReto(mundoId, iMision) {
  mundoActualId = mundoId;
  const m = mundoActual();
  const base = nivelBasePerfil();
  estadoReto = {
    mundoId, iMision,
    nivel: Math.max(1, Math.min(3, P.perfil.ultimoNivelReto || base)),
    preguntas: [], indice: 0,
    aciertos: 0, errores: 0, racha: 0, mejorRacha: 0,
    nivelInicial: base,
    respondida: false,
    pistas: 0,
    tipo: null,
    ordenElegido: [], ordenDisponibles: [],
    seleccion: []
  };
  estadoReto.preguntas = elegirPreguntas(m.misiones[iMision].qs, estadoReto.nivel);
  P.reto = snapshotReto();
  guardar();
  historial = [];
  mostrar("reto", { sinHistorial: true, volver: false });
}
/* --- Guardado / restauración de una misión a medias --- */
function snapshotReto() {
  if (!estadoReto) return null;
  return {
    mundoId: estadoReto.mundoId, iMision: estadoReto.iMision,
    nivel: estadoReto.nivel, nivelInicial: estadoReto.nivelInicial,
    indice: estadoReto.indice, respondida: !!estadoReto.respondida,
    resultados: (estadoReto.resultados || []).slice(),
    preguntas: estadoReto.preguntas,
    racha: estadoReto.racha, mejorRacha: estadoReto.mejorRacha,
    erroresSeguidos: estadoReto.erroresSeguidos || 0,
    guardado: Date.now()
  };
}
function restaurarReto() {
  const r = P.reto;
  if (!r || !r.preguntas || !r.preguntas.length) { delete P.reto; guardar(); return false; }
  estadoReto = {
    mundoId: r.mundoId, iMision: r.iMision,
    nivel: Math.max(1, Math.min(3, r.nivel || 1)),
    nivelInicial: r.nivelInicial || 1,
    preguntas: r.preguntas, indice: r.indice || 0,
    aciertos: 0, errores: 0,
    racha: r.racha || 0, mejorRacha: r.mejorRacha || 0,
    resultados: (r.resultados || []).slice(),
    respondida: false, pistas: 0, tipo: null,
    erroresSeguidos: r.erroresSeguidos || 0,
    ordenElegido: [], ordenDisponibles: [], seleccion: []
  };
  // Si ya había respondido la pregunta actual, seguimos con la siguiente
  if (r.respondida) estadoReto.indice = r.indice + 1;
  mundoActualId = r.mundoId;
  return true;
}
function retoMundo() { return DATOS.find(m => m.id === estadoReto.mundoId); }
function retoMision() { return retoMundo().misiones[estadoReto.iMision]; }
function retoPersonaje() { const m = retoMundo(); const mi = retoMision(); return m.chars[mi.c] || m.chars[0]; }

const ADAPT_PALABRAS = NIVEL_INFO;
function chipAdaptacion() {
  const info = ADAPT_PALABRAS[estadoReto.nivel];
  return `<button class="adapt-chip ${info.clase}" data-accion="info-adaptacion" title="Toca para saber cómo funciona">${info.emoji} ${info.nombre}</button>`;
}
function vistaReto() {
  const m = retoMundo();
  const mi = retoMision();
  const pers = retoPersonaje();
  const q = estadoReto.preguntas[estadoReto.indice];
  estadoReto.tipo = q.t;

  const dots = estadoReto.preguntas.map((_, i) => {
    let cls = "reto-dot";
    if (i < estadoReto.indice) cls += estadoReto.resultados && estadoReto.resultados[i] === 0 ? " bad" : " ok";
    if (i === estadoReto.indice) cls += " actual";
    return `<span class="${cls}">${i < estadoReto.indice ? (estadoReto.resultados && estadoReto.resultados[i] === 0 ? "✕" : "✓") : i + 1}</span>`;
  }).join("");

  let cuerpo = "";
  if (q.t === "mc" || q.t === "inv" || q.t === "who" || q.t === "lis") {
    cuerpo = cuerpoOpciones(q, m);
  } else if (q.t === "ord") {
    estadoReto.ordenDisponibles = shuffle(q.a.split(" "));
    estadoReto.ordenElegido = [];
    cuerpo = cuerpoOrdenar(q);
  }

  const escuchando = q.t === "lis";
  const preguntaHTML = q.t === "lis"
    ? `<div class="pregunta pregunta-es">🔊 Escucha y elige el significado</div>`
    : `<div class="pregunta${q.t === "inv" ? " pregunta-es" : ""}">${escapeHTML(q.p)}</div>`;

  return `
  <div class="reto-wrap">
    <div class="reto-top">
      <div class="reto-mundo-tag">${m.emoji} ${escapeHTML(m.nombre)} · <span class="mision-mini">Misión ${estadoReto.iMision + 1}</span></div>
      <div class="reto-progress" aria-label="Progreso de la misión">${dots}</div>
      ${chipAdaptacion()}
    </div>

    <section class="reto-card tarjeta">
      <div class="habla-cara">
        <div class="cara-emoji">${pers.e}</div>
        <div class="dialogo-info">
          <div class="nombre">${escapeHTML(pers.n)}</div>
          <div class="frase">${escapeHTML(mi.h)}</div>
        </div>
        <button class="speak-btn" data-accion="escuchar" aria-label="Escuchar de nuevo" title="Escuchar otra vez">🔊</button>
      </div>

      ${escuchando ? `<div class="listen-box"><button class="big-speaker" data-accion="escuchar" aria-label="Escuchar">🔊</button><small>Toca para escuchar otra vez</small></div>` : ""}

      ${preguntaHTML}
      ${q.t === "mc" ? `<div class="traduccion-oculta" data-accion="mostrar-traduccion">🙈 Mostrar traducción (¡inténtalo primero!)</div>` : `<div class="traduccion-oculta" style="visibility:hidden">.</div>`}

      ${cuerpo}

      <div class="reto-acciones">
        <button class="hint-btn" data-accion="pista" title="Quita 2 opciones incorrectas">💡 Pista (15 🪙)</button>
        <span id="racha-badge" class="racha-badge" ${estadoReto.racha >= 2 ? "" : "hidden"}>🔥 Racha x${estadoReto.racha}</span>
      </div>
      <div class="pista-text" id="pista-text"></div>
    </section>

    <div class="feedback" id="feedback" role="status" aria-live="assertive" aria-atomic="true"></div>
  </div>`;
}
function opcionesMezcladas(q) {
  const correctasJunto = shuffle(q.o.concat([q.a]));
  estadoReto.seleccion = correctasJunto;
  return correctasJunto;
}
function cuerpoOpciones(q, m) {
  const opciones = opcionesMezcladas(q);
  estadoReto.pistas = 0;
  let cls = "opciones-grid";
  if (q.t === "who") cls += " opt-3col";
  const botones = opciones.map((op, i) => {
    const letra = ["A", "B", "C", "D", "E"][i];
    if (q.t === "who") {
      return `<button class="opcion opcion-quien" data-opcion="${i}"><span class="opcion-quien-e">${emojiDePersonaje(m, op)}</span><span>${escapeHTML(op)}</span></button>`;
    }
    return `<button class="opcion" data-opcion="${i}"><span class="opcion-letra">${letra}</span><span>${escapeHTML(op)}</span></button>`;
  }).join("");
  return `<div class="${cls}" id="opciones">${botones}</div>`;
}
function cuerpoOrdenar(q) {
  estadoReto.ordenDisponibles = shuffle(q.a.split(" "));
  estadoReto.ordenElegido = [];
  const tiles = estadoReto.ordenDisponibles.map((w, i) =>
    `<button class="tile" data-tile="${i}" data-zona="libre">${escapeHTML(w)}</button>`).join("");
  return `
    <div class="order-answer" id="order-answer" aria-label="Tu respuesta"></div>
    <div class="order-bank" id="order-bank">${tiles}</div>
    <div class="order-row">
      <button class="btn btn-principal" data-accion="comprobar-ord" id="btn-comprobar" disabled>✅ Comprobar</button>
      <button class="btn btn-secundario" data-accion="borrar-ord">🧽 Borrar</button>
    </div>`;
}
function movimientoTile(tile) {
  const zona = tile.dataset.zona;
  const w = tile.textContent;
  if (zona === "libre") {
    estadoReto.ordenElegido.push({ text: w, el: tile });
    tile.dataset.zona = "elegida";
    tile.classList.add("en-answer");
    $("#order-answer").appendChild(tile);
  } else {
    estadoReto.ordenElegido = estadoReto.ordenElegido.filter(x => x.el !== tile);
    tile.dataset.zona = "libre";
    tile.classList.remove("en-answer");
    $("#order-bank").appendChild(tile);
  }
  $("#btn-comprobar").disabled = estadoReto.ordenElegido.length === 0;
}
function comprobarOrden() {
  if (estadoReto.respondida) return;
  const q = estadoReto.preguntas[estadoReto.indice];
  const armada = estadoReto.ordenElegido.map(x => x.text).join(" ");
  const correcta = normaliza(armada) === normaliza(q.a);
  responder(correcta);
}

/* ============ Responder una pregunta ============ */
function responder(acierto) {
  const q = estadoReto.preguntas[estadoReto.indice];
  if (estadoReto.respondida) return;
  estadoReto.respondida = true;
  estadoReto.resultados = estadoReto.resultados || [];
  estadoReto.resultados[estadoReto.indice] = acierto ? 1 : 0;

  const m = retoMundo();
  if (!P.stats[m.id]) P.stats[m.id] = { ok: 0, err: 0 };
  P.stats[m.id][acierto ? "ok" : "err"]++;

  if (acierto) {
    P.totalOk++; P.rachaGlobal = (P.rachaGlobal || 0) + 1;
    estadoReto.racha++;
    estadoReto.mejorRacha = Math.max(estadoReto.mejorRacha, estadoReto.racha);
    P.mejorRacha = Math.max(P.mejorRacha, estadoReto.racha);
    P.monedas += 8; P.xp += 25;
    SFX.ok();
    agregarDiccionario(q, m);
    // Adaptación: 3 seguidas correctas -> subir nivel
    if (estadoReto.racha % 3 === 0 && estadoReto.nivel < 6) { estadoReto.nivel++; toast("⬆️ Subes a reto " + NIVEL_INFO[estadoReto.nivel].nombre + " " + NIVEL_INFO[estadoReto.nivel].emoji); }
  } else {
    P.totalErr++; P.rachaGlobal = 0;
    estadoReto.racha = 0;
    SFX.bad();
    // Adaptación: 2 seguidas erradas -> bajar nivel
    estadoReto.erroresSeguidos = (estadoReto.erroresSeguidos || 0) + 1;
    if (estadoReto.erroresSeguidos >= 2 && estadoReto.nivel > 1) { estadoReto.nivel--; estadoReto.erroresSeguidos = 0; toast("⬇️ Bajamos a reto " + NIVEL_INFO[estadoReto.nivel].nombre + " " + NIVEL_INFO[estadoReto.nivel].emoji); }
  }
  if (acierto) estadoReto.erroresSeguidos = 0;
  P.reto = snapshotReto();
  guardar();

  // Marcar opciones
  $$(".opcion").forEach(btn => {
    const elegida = estadoReto.respuestaElegida;
    const esCorrecta = btn.dataset.opcion !== undefined && estadoReto.seleccion[Number(btn.dataset.opcion)] === q.a;
    if (esCorrecta) btn.classList.add("correcta");
    if (elegida === btn) btn.classList.add(acierto ? "correcta" : "erronea");
    if (!acierto && esCorrecta) btn.classList.add("correcta");
    btn.style.pointerEvents = "none";
  });
  $$(".tile").forEach(t => { t.style.pointerEvents = "none"; });
  $("#btn-comprobar") && ($("#btn-comprobar").disabled = true);

  mostrarFeedback(acierto, q);
  actualizarChips();
}
function agregarDiccionario(q, m) {
  let en = "", es = "";
  if (q.t === "mc")  { en = q.p; es = q.a; }
  else if (q.t === "inv") { en = q.a; es = q.p; }
  else if (q.t === "lis") { en = q.p; es = q.a; }
  else if (q.t === "ord") { en = q.a; es = q.p; }
  else return; // "who" no es una palabra
  const clave = normaliza(en);
  if (!P.diccionario[clave]) P.diccionario[clave] = { en, es, mundo: m.nombre };
}
function mostrarFeedback(acierto, q) {
  const fb = $("#feedback");
  fb.className = "feedback visible " + (acierto ? "good" : "bad");
  const esWho = q.t === "who";
  const ingles = (q.t === "inv" || q.t === "ord") ? q.a : q.p;
  const respuesta = q.a;
  const enTxt = esWho ? (emojiDePersonaje(retoMundo(), q.a) + " " + q.a) : ingles;
  const speakTexto = esWho ? q.a : ingles;
  fb.innerHTML = `
    <div class="fb-texto">${acierto ? "✅ ¡Correcto!" : "❌ ¡Casi!"} ${acierto ? "+8 🪙 +25 XP" : ""}</div>
    <div class="en">${escapeHTML(enTxt)}</div>
    ${esWho ? "" : `<div class="es">${escapeHTML("Respuesta correcta: " + respuesta)}</div>`}
    ${q.n ? `<div class="nota">💡 ${escapeHTML(q.n)}</div>` : ""}
    <div class="fb-row">
      <button class="speak-btn" data-accion="hablar-en" data-texto="${escapeHTML(speakTexto)}" aria-label="Escuchar">🔊</button>
      <span style="flex:1"></span>
      <button class="btn btn-principal" data-accion="siguiente">${estadoReto.indice + 1 >= estadoReto.preguntas.length ? "Ver resultado 🏆" : "Siguiente ➡"}</button>
    </div>`;
}
function siguientePregunta() {
  estadoReto.respondida = false;
  estadoReto.respuestaElegida = null;
  estadoReto.pistas = 0;
  if (estadoReto.indice + 1 >= estadoReto.preguntas.length) {
    terminarMision();
    return;
  }
  estadoReto.indice++;
  mostrar("reto", { sinHistorial: true, volver: false });
  if (estadoReto.preguntas[estadoReto.indice].t === "lis") hablar(estadoReto.preguntas[estadoReto.indice].p);
}

/* ============ Terminar misión y resultados ============ */
function terminarMision() {
  const m = retoMundo();
  const total = estadoReto.preguntas.length;
  const ok = estadoReto.resultados.filter(Boolean).length;
  const stars = ok >= total ? 3 : ok >= total - 1 ? 2 : ok >= Math.ceil(total * 0.6) ? 1 : 0;
  estadoReto.estrellasIntento = stars;
  const clave = m.id + "-" + estadoReto.iMision;
  const yaTenia = P.estrellas[clave] || 0;
  if (stars > yaTenia) P.estrellas[clave] = stars;

  if (!P._recompensados) P._recompensados = {};
  const primeraVez = stars >= 1 && !P._recompensados[clave];
  if (primeraVez) {
    P.monedas += 30;
    P.xp += 50;
    P.retosJugados++;
    P._recompensados[clave] = true;
  }
  if (stars >= 1) { P.xp += stars * 25; P.monedas += stars * 10; }
  estadoReto.bonusPrimeraVez = primeraVez;

  // Guardar último nivel alcanzado para el próximo reto
  P.perfil.ultimoNivelReto = estadoReto.nivel;
  delete P.reto; // la misión ya terminó: no queda nada a medias
  guardar();
  otorgarInsignias();
  mostrar("resultado", { sinHistorial: true, volver: false });
  if (stars >= 1) { SFX.victoria(); lanzarConfetti(40 + stars * 25); } else { SFX.bad(); }
}
function otorgarInsignias() {
  const dar = id => { if (!P.insignias.includes(id)) { P.insignias.push(id); } };
  if (P.retosJugados >= 1 || totalEstrellas() >= 1) dar("primera");
  if (P.mejorRacha >= 5) dar("racha5");
  const hay3 = Object.values(P.estrellas).some(v => v === 3);
  if (hay3) dar("perfecto");
  if (totalPalabras() >= 25) dar("pal25");
  if (totalPalabras() >= 75) dar("pal75");
  DATOS.forEach((m, i) => { if (mundoCompletado(m)) dar("mun" + (i + 1)); });
  if (DATOS.every(mundoCompletado)) dar("todos");
  guardar();
}
function vistaResultado() {
  const m = retoMundo();
  const ok = estadoReto.resultados.filter(Boolean).length;
  const total = estadoReto.resultados.length;
  const stars = estadoReto.estrellasIntento !== undefined ? estadoReto.estrellasIntento : 0;
  const ganado = stars >= 1;
  const bonusX = (ganado && estadoReto.bonusPrimeraVez) ? 50 : 0;
  const bonusM = (ganado && estadoReto.bonusPrimeraVez) ? 30 : 0;
  const pers = retoPersonaje();
  const siguienteDisponible = estadoReto.iMision + 1 < m.misiones.length && misionAbierta(m, estadoReto.iMision + 1);
  const esUltimaMision = estadoReto.iMision + 1 >= m.misiones.length;
  const mundoSiguiente = DATOS[DATOS.indexOf(m) + 1];

  return `
  <section class="resultado-card tarjeta">
    <div class="cara-resultado">${ganado ? pers.e : "💪"}</div>
    <h2 class="resultado-titulo">${ganado ? "¡Misión completada!" : "¡Casi lo logras!"}</h2>
    <div class="estrellas-box" aria-label="Estrellas obtenidas">
      ${[1, 2, 3].map(i => `<span class="estrella${i <= stars ? " on" : ""}">★</span>`).join("")}
    </div>
    <p class="resultado-resumen">
      Contestaste <b>${ok} de ${total}</b> correctas.<br>
      ${ganado ? "El mundo se ilumina un poquito más gracias a ti. ✨" : "Necesitas <b>3 de 5</b> correctas. ¡Tú puedes, vuelve a intentarlo!"}
    </p>
    <div class="xp-row">
      <span class="chip xp xp-chip">+${ok * 25 + bonusX + (ganado ? stars * 25 : 0)} XP</span>
      <span class="chip oro xp-chip">+${ok * 8 + bonusM + (ganado ? stars * 10 : 0)} 🪙</span>
      <span class="chip xp-chip">🔥 Racha máxima: ${estadoReto.mejorRacha}</span>
    </div>
    <p class="subtitulo">Nivel adaptativo actual: ${NIVEL_INFO[estadoReto.nivel].emoji} ${NIVEL_INFO[estadoReto.nivel].nombre}</p>
    <div class="botones-finales">
      ${siguienteDisponible ? `<button class="btn btn-principal" data-accion="mision-siguiente">Siguiente misión ➡</button>` : ""}
      ${(!siguienteDisponible && esUltimaMision && mundoSiguiente && mundoAbierto(DATOS.indexOf(m) + 1)) ? `<button class="btn btn-principal" data-accion="ir-mundo-siguiente">¡${escapeHTML(mundoSiguiente.nombre)} abierto! 🌍</button>` : ""}
      <button class="btn btn-secundario" data-accion="reintentar">${ganado ? "🔄 Repetir misión" : "💪 Intentar de nuevo"}</button>
      <button class="btn btn-secundario" data-accion="volver-mundo">🌍 Volver al mundo</button>
    </div>
  </section>`;
}
function lanzarConfetti(n) {
  const colores = ["#f1c40f", "#e74c3c", "#2ecc71", "#3498db", "#9b59b6", "#ff6b9d", "#ffd700"];
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div");
    el.className = "confetti";
    el.style.left = Math.random() * 100 + "vw";
    el.style.background = colores[Math.floor(Math.random() * colores.length)];
    el.style.animationDelay = (Math.random() * 0.8) + "s";
    el.style.animationDuration = (2 + Math.random() * 1.5) + "s";
    el.style.transform = "rotate(" + Math.random() * 360 + "deg)";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
}

/* ===================================================================
   PANTALLAS EXTRA: DICCIONARIO, INSIGNIAS, PROGRESO
   =================================================================== */
function vistaDiccionario() {
  const entradas = Object.values(P.diccionario).sort((a, b) => a.en.toLowerCase().localeCompare(b.en.toLowerCase()));
  const lista = entradas.length
    ? entradas.map(e => `
      <div class="dicc-item">
        <b>${escapeHTML(e.en)}</b>
        <span>${escapeHTML(e.es)}</span>
        <small>${escapeHTML(e.mundo)}</small>
        <button class="speak-btn" data-accion="hablar-en" data-texto="${escapeHTML(e.en)}" aria-label="Escuchar">🔊</button>
      </div>`).join("")
    : `<p class="explica">Aún no hay palabras. ¡Completa misiones para que se sumen aquí todas las que vayas aprendiendo! 📘</p>`;
  return `
  <div class="dicc-header">
    <h2>📖 Mi diccionario (${entradas.length})</h2>
    <p class="subtitulo">Todas las palabras y frases que has respondido bien. Toca 🔊 para escucharlas en inglés.</p>
    <input class="search-bar" id="dict-search" type="search" placeholder="🔍 Buscar palabra en inglés o español..." aria-label="Buscar en el diccionario">
  </div>
  <div id="dict-lista" class="dicc-lista">${lista}</div>`;
}
function filtrarDiccionario(q) {
  const query = normaliza(q);
  $$("#dict-lista .dicc-item").forEach(item => {
    const txt = normaliza(item.textContent);
    item.style.display = (!query || txt.includes(query)) ? "" : "none";
  });
}
function vistaInsignias() {
  const grid = INSIGNIAS.map(ins => {
    const obtenida = P.insignias.includes(ins.id);
    return `
    <div class="insignia-card ${obtenida ? "on" : "off"}">
      <div class="ins-emoji">${obtenida ? ins.e : "🔒"}</div>
      <div class="ins-n">${escapeHTML(ins.n)}</div>
      <div class="ins-d">${escapeHTML(ins.d)}</div>
    </div>`;
  }).join("");
  return `
  <div class="cabecera-mapa"><h2>🏅 Mis insignias (${P.insignias.length}/${INSIGNIAS.length})</h2></div>
  <div class="grid-mundos" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">${grid}</div>`;
}
function vistaProgreso() {
  const filas = DATOS.map(m => {
    const ok = (P.stats[m.id] || { ok: 0, err: 0 }).ok;
    const err = (P.stats[m.id] || { ok: 0, err: 0 }).err;
    const tot = ok + err;
    const pct = tot ? Math.round(ok * 100 / tot) : 0;
    const est = estrellasMundo(m);
    return `
    <div class="prog-row">
      <div class="prog-mundo-head"><span>${m.emoji} <b>${escapeHTML(m.nombre)}</b></span><span>⭐ ${est}/9 · ${tot ? pct + "% aciertos" : "sin jugar"}</span></div>
      <div class="prog-bar-bg"><div class="prog-bar" style="width:${est / 9 * 100}%"></div></div>
    </div>`;
  }).join("");
  const totOk = P.totalOk, totErr = P.totalErr, tot = totOk + totErr;
  const precision = tot ? Math.round(totOk * 100 / tot) : 0;
  return `
  <div class="cabecera-mapa">
    <h2>📊 El progreso de ${escapeHTML(P.perfil.nombre)}</h2>
    <div class="progreso-total">
      <span class="chip xp-chip">✅ ${totOk} correctas</span>
      <span class="chip xp-chip">🎯 ${precision}% de precisión</span>
      <span class="chip oro xp-chip">⭐ ${totalEstrellas()} estrellas de ${DATOS.length * 9}</span>
      <span class="chip xp-chip">📖 ${totalPalabras()} palabras</span>
      <span class="chip xp-chip">🏅 Nivel ${nivelJugador()}</span>
      <span class="chip xp-chip">🔥 Mejor racha: ${P.mejorRacha}</span>
    </div>
    ${filas}
  </div>
  <div class="ajustes-box">
    <button class="btn btn-secundario" data-accion="editar-perfil">⚙️ Cambiar perfil / ajustar reto</button>
    <button class="btn btn-secundario btn-borrar" data-accion="borrar-progreso" title="Borra estrellas, monedas, XP, diccionario e insignias y vuelve al cuestionario de inicio">🗑️ Borrar</button>
  </div>`;
}

/* ===================================================================
   EVENTOS GLOBALES
   =================================================================== */
function iniciarNuevoPerfil(ev) {
  ev.preventDefault();
  const nombre = ($("#input-nombre").value || "").trim();
  if (nombre.length < 2) { toast("✏️ Escribe al menos 2 letras"); return; }
  if (borrador.edad === null) { toast("🎂 Elige tu edad"); return; }
  if (borrador.sabe === null) { toast("💬 Di cuánto sabes de inglés"); return; }
  P.perfil = {
    nombre,
    edad: borrador.edad,
    sabe: borrador.sabe,
    nivel: nivelPorEdadYSaber(borrador.edad, borrador.sabe),
    ultimoNivelReto: null
  };
  SFX.moneda();
  guardar();
  historial = [];
  mostrar("mapa", { sinHistorial: true });
  toast("¡Bienvenido/a, " + nombre + "! 🎉 Tu reto es " + NIVEL_INFO[P.perfil.nivel].nombre);
}
function reiniciarBorrador(paraEditar) {
  if (paraEditar && P.perfil) {
    borrador.nombre = P.perfil.nombre;
    borrador.edad = P.perfil.edad;
    borrador.sabe = P.perfil.sabe;
  } else {
    borrador = { nombre: "", edad: null, sabe: null };
  }
}

document.addEventListener("click", ev => {
  const t = ev.target.closest("[data-accion]");
  const mundoBtn = ev.target.closest("[data-mundo]");
  const misionBtn = ev.target.closest("[data-mision]");
  const opcionBtn = ev.target.closest("[data-opcion]");
  const tileBtn = ev.target.closest("[data-tile]");
  const edadBtn = ev.target.closest("[data-edad]");
  const sabeBtn = ev.target.closest("[data-sabe]");

  /* --- Selector de edad / nivel de inglés --- */
  if (edadBtn) { SFX.click(); borrador.edad = Number(edadBtn.dataset.edad); app.innerHTML = vistaBienvenida(); return; }
  if (sabeBtn) { SFX.click(); borrador.sabe = Number(sabeBtn.dataset.sabe); app.innerHTML = vistaBienvenida(); return; }

  /* --- Opciones de respuesta --- */
  if (opcionBtn && estadoReto && !estadoReto.respondida) {
    SFX.click();
    const i = Number(opcionBtn.dataset.opcion);
    estadoReto.respuestaElegida = opcionBtn;
    const q = estadoReto.preguntas[estadoReto.indice];
    const acierto = estadoReto.seleccion[i] === q.a;
    responder(acierto);
    return;
  }

  /* --- Tiles para ordenar --- */
  if (tileBtn && tileBtn.classList.contains("tile")) {
    if (estadoReto && estadoReto.respondida) return;
    SFX.click();
    movimientoTile(tileBtn);
    return;
  }

  /* --- Botones con acción --- */
  if (t) {
    const accion = t.dataset.accion;
    switch (accion) {
      case "continuar": SFX.moneda(); historial = []; mostrar("mapa", { sinHistorial: true }); break;
      case "cambiar-perfil": reiniciarBorrador(true); historial = []; mostrar("bienvenida", { sinHistorial: true }); break;
      case "progreso": mostrar("progreso", { volver: true }); break;
      case "diccionario": mostrar("diccionario", { volver: true }); break;
      case "insignias": mostrar("insignias", { volver: true }); break;
      case "editar-perfil": reiniciarBorrador(true); mostrar("bienvenida", { volver: true }); break;
      case "escuchar": if (estadoReto) { SFX.click(); hablar(estadoReto.preguntas[estadoReto.indice].p); } break;
      case "hablar-en": hablar(t.dataset.texto); break;
      case "mostrar-traduccion": {
        const q = estadoReto && estadoReto.preguntas[estadoReto.indice];
        if (q) t.textContent = "👀 Traducción: " + (q.t === "mc" ? q.a : q.p);
        break;
      }
      case "info-adaptacion": {
        const n = estadoReto ? estadoReto.nivel : 1;
        const subirTexto = n >= 6 ? "¡Estás al máximo: ya caes todo!" : "Acierta 3 seguidas para subir";
        toast("🧮 El juego está en " + NIVEL_INFO[n].nombre + ". " + subirTexto + "; falla 2 seguidas y bajamos.");
        break;
      }
      case "pista": usarPista(); break;
      case "comprobar-ord": comprobarOrden(); break;
      case "borrar-ord": borrarOrden(); break;
      case "siguiente": SFX.click(); siguientePregunta(); break;
      case "mision-siguiente": {
        SFX.click();
        const m = retoMundo();
        iniciarReto(m.id, estadoReto.iMision + 1);
        break;
      }
      case "ir-mundo-siguiente": {
        SFX.moneda();
        const idx = DATOS.findIndex(m => m.id === estadoReto.mundoId) + 1;
        mundoActualId = DATOS[idx].id;
        historial = [];
        mostrar("mundo", { sinHistorial: true });
        break;
      }
      case "reintentar": {
        SFX.click();
        iniciarReto(estadoReto.mundoId, estadoReto.iMision);
        break;
      }
      case "volver-mundo": mostrar("mundo", { sinHistorial: true }); break;
      case "volver-mapa": historial = []; mostrar("mapa", { sinHistorial: true }); break;
      case "continuar-reto": {
        SFX.click();
        if (restaurarReto()) {
          if (estadoReto.indice >= estadoReto.preguntas.length) terminarMision();
          else { historial = []; mostrar("reto", { sinHistorial: true, volver: false }); }
        } else { render(); }
        break;
      }
      case "abandonar-reto": {
        delete P.reto;
        guardar();
        toast("Misión abandonada. Tu progreso se queda como está 😌");
        render();
        break;
      }
      case "borrar-progreso": {
        const ok = window.confirm("¿Borrar tu progreso, " + P.perfil.nombre + "?\n\nSe borrarán:\n• ⭐ estrellas  • 🪙 monedas  • 🏅 XP\n• 📖 diccionario  • 🏅 insignias\n• La misión a medias, si hay alguna\n\n¡Volverás al cuestionario de inicio! ¿Borrar?");
        if (ok) {
          const audio = P.audio;
          P = nuevoSave();
          P.audio = audio;
          guardar();
          borrador = { nombre: "", edad: null, sabe: null };
          historial = [];
          mostrar("bienvenida", { sinHistorial: true });
          toast("🗑️ Progreso borrado. Aquí tienes el cuestionario de inicio, ¡de nuevo 😎! 🎮");
        }
        break;
      }
    }
    return;
  }

  /* --- Navegación de mundos y misiones --- */
  if (mundoBtn && !mundoBtn.classList.contains("locked")) {
    SFX.click();
    mundoActualId = mundoBtn.dataset.mundo;
    mostrar("mundo", { volver: true });
    return;
  }
  if (misionBtn) {
    const i = Number(misionBtn.dataset.mision);
    SFX.click();
    iniciarReto(mundoActualId, i);
    return;
  }
});
document.addEventListener("submit", ev => {
  if (ev.target.id === "form-perfil") iniciarNuevoPerfil(ev);
});
document.addEventListener("input", ev => {
  if (ev.target.id === "input-nombre") borrador.nombre = ev.target.value;
  if (ev.target.id === "dict-search") filtrarDiccionario(ev.target.value);
});
document.addEventListener("keydown", ev => {
  if (pantalla !== "reto" || !estadoReto || estadoReto.respondida) return;
  const mapa = { 1: 0, 2: 1, 3: 2, 4: 3 };
  if (mapa[ev.key] !== undefined) {
    const btn = $$(".opcion")[mapa[ev.key]];
    if (btn) btn.click();
  }
});

/* ============ Pistas ============ */
function usarPista() {
  if (!estadoReto || estadoReto.respondida) return;
  const q = estadoReto.preguntas[estadoReto.indice];
  if (P.monedas < 15) { toast("🪙 Necesitas 15 monedas para la pista"); return; }
  const opcionesBtns = $$(".opcion");
  if (q.t === "ord") {
    const p = $("#pista-text");
    p.textContent = "💡 La frase empieza con: “" + q.a.split(" ")[0] + "…”";
    P.monedas -= 15; guardar(); actualizarChips(); SFX.moneda(); return;
  }
  if (q.t === "who") {
    $("#pista-text").textContent = "💡 Pista: " + q.a + " es un personaje de " + retoMundo().nombre + " " + retoMundo().emoji;
    P.monedas -= 15; guardar(); actualizarChips(); SFX.moneda(); return;
  }
  const incorrectas = opcionesBtns.filter(btn => estadoReto.seleccion[Number(btn.dataset.opcion)] !== q.a);
  const aOcultar = shuffle(incorrectas).slice(0, Math.min(2, incorrectas.length));
  aOcultar.forEach(b => b.classList.add("pista-fuera"));
  P.monedas -= 15; guardar(); actualizarChips(); SFX.moneda();
  toast("💡 2 opciones falsas eliminadas");
}
function borrarOrden() {
  $$("#order-answer .tile").forEach(t => movimientoTile(t));
  $("#pista-text").textContent = "";
}

/* ============ Arranque ============ */
if (P.perfil) { historial = []; mostrar("mapa", { sinHistorial: true }); }
else { historial = []; mostrar("bienvenida", { sinHistorial: true }); }
if (window && typeof window.addEventListener === "function") window.addEventListener("beforeunload", guardar);
