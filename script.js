// =========================================================================
// 1. CONFIGURACIÓN PRINCIPAL
// =========================================================================
const MODO_PRUEBA = false;
const EXTENSION_TAPITAS = ".jpg";
const INICIALES_SELLO = "A&J♥";

// =========================================================================
// 2. CONTENIDO DE LOS 24 DÍAS (CON TUS MENSAJES Y ENLACES CONSERVADOS)
// =========================================================================
const sorpresas = [
  {
    dia: 1,
    titulo: "Nuestra canción, nuestro nuevo comienzo 🎶❤️",
    mensaje: "¡Feliz inicio de diciembre, mi amor! Hice este calendario especialmente para ti; cada día hasta Nochebuena podrás abrir una puertita.\n\nNo podía empezar este mes de otra forma que no fuera con la canción que marcó el momento en que volvimos a estar juntos. Cada vez que suena me recuerda lo feliz que soy de tenerte a mi lado.",
    textoBoton: "Escuchar nuestra canción ▶️",
    urlBoton: "https://youtu.be/_zmjCoWvXYg"
  },
  {
    dia: 2,
    titulo: "Vale por un postre 🍓",
    mensaje: "Porque barriga llena, corazón contento... Hoy te ganaste tu postre favorito amor, y lo escoges tu amor 😂❤️",
    vale: "1 Postre casero a elección (cheesecake, galletas o lo que más se te antoje)."
  },
  {
    dia: 3,
    titulo: "Viaje en el tiempo 📸",
    mensaje: "Esta fue una de nuestras primeras fotos juntos. Si supieras lo nerviosa y feliz que estaba ese día... Te amo tanto 🥰💕",
    imagenSorpresa: "img/sorpresa-3.jpg"
  },
  {
    dia: 4,
    titulo: "5 cosas que amo de ti ❤️",
    mensaje: "1. Tu forma de cómo ves el mundo con esos ojitos tan lindos 🥹🤎.\n2. El empeño que le pones a tu vida, incluso cuando al parecer todo está en contra de ti, siempre admiraré esa fortaleza que tienes amor 💪🤩.\n3. Tus abrazos que reinician todo lo malo sin duda 🫂❤️‍🔥.\n4. Tu dulzura y tu corazón tan lleno de amor🥰💕.\n5. La paz que siento cuando estoy contigo, mi lugar seguro 🏚️😻."
  },
  {
    dia: 5,
    titulo: "Reto exprés del día 😜",
    mensaje: "¡Alerta de misión! Mándame ahora mismo una selfie haciendo tu mejor cara chistosa para desbloquear un chocolate caliente la próxima vez que nos veamos ☕💕.",
    textoBoton: "Enviar mi foto por WhatsApp 📲",
    urlBoton: "https://wa.me/"
  },
  {
    dia: 6,
    titulo: "Noche de videojuegos 🎮🎄",
    mensaje: "Hoy tú tienes el control total. Jugamos lo que tú elijas, el tiempo que quieras, y yo me encargo de llevar los snacks y las bebidas (obviamente en tu casa).",
    vale: "Pase libre para una sesión gamer juntos + snacks incluidos."
  },
  {
    dia: 7,
    titulo: "Un dibujito de nosotros 🎨",
    mensaje: "Intenté retratarnos a mi manera porque eres mi persona favorita en este mundo. Espero que te guste tanto como a mí me gustó hacerlo para ti.",
    imagenSorpresa: "img/sorpresa-7.jpg"
  },
   {
    dia: 8,
    titulo: "Misión fotográfica 📸😂",
    mensaje: "Este regalo es técnicamente para los dos: la próxima vez que salgamos vamos a tener una sesión de fotos juntos y tú tienes prohibido poner cara de grinch 🤣💚.",
    vale: "1 Mini sesión de fotos juntos (mínimo 20 fotos) con tu mejor sonrisa."
  },
  {
    dia: 9,
    titulo: "El menú misterioso 🎁🤫",
    mensaje: "Hoy el destino (o sea yo) te deja elegir tu propia sorpresa a ciegas.\n\nMándame un mensaje ahora mismo con la letra A, B o C y descubre qué te ganaste hoy:\n\n🅰️ Ir a comer hamburguesas 🍔\n🅱️ Ir por una pizza🍕\n🅾️ Ir por un helado 🍨🩷\n\n."
  },
  {
    dia: 10,
    titulo: "Vale por un masaje relajante 💆‍♂️",
    mensaje: "Para cuando salgas cansado del día o tengas tensión acumulada: este cupón nunca caduca y se puede reclamar en cualquier momento.",
    vale: "15 minutos de masaje en la espalda, cuello o cabeza (sin fecha de vencimiento)."
  },
  {
    dia: 11,
    titulo: "Recuerdo de nuestro primer viaje 🏖️🌞🌊🌅🩵",
    mensaje: "Este día es de mis recuerdos favoritos contigo. Me encanta y me gustaría seguir conociendo lugares nuevos a tu lado, porque contigo cualquier destino se vuelve inolvidable.",
    imagenSorpresa: "img/sorpresa-11.jpg"
  },
  {
    dia: 12,
    titulo: "Maratón de películas 🍿",
    mensaje: "Tú eliges la cartelera (ya sean navideñas, de terror o de acción), nos acomodamos abrigaditos.",
    vale: "1 Tarde/Noche de maratón de películas elegidas 100% por ti."
  },
  {
    dia: 13,
    titulo: "Hoy digo que SÍ a todo 😇✨",
    mensaje: "Hoy te ganaste un pase especial: durante nuestra próxima salida digo que SÍ a lo que propongas (comer algo, caminar por algún lado, jugar algo o quedarnos viendo algo) 🥹🩷.",
    vale: "1 Pase de 'Hoy digo que sí' en nuestra próxima salida."
  },
  {
  
    dia: 14,
    titulo: "Mi foto favorita de ti 🌙✨",
    mensaje: "Hay fotos que gustan por cómo se ven, y esta me encanta por lo que me hace sentir.\n\nAl igual que la luna, tú me das una paz muy bonita y sigo sintiendo que fuiste una señal de que Dios te puso en mi camino 🥺🩷.",
    imagenSorpresa: "img/sorpresa-14.jpg"
  },
  {
    dia: 15,
    titulo: "Vale por un antojo 🍔🍦",
    mensaje: "Hoy se cumple un capricho. Vamos juntos por tu comida rápida, helado, café o dulce favorito.",
    vale: "1 Salida exprés a comer tu antojo favorito."
  },
  {
    dia: 16,
    titulo: "Trivia de pareja 🧠❤️",
    mensaje: "Responde estas 3 preguntas por chat (sin hacer trampa):\n\n1. ¿Dónde fue nuestra primera cita?\n2. ¿Cuál es mi comida o postre favorito?\n3. ¿Qué canción me dedicarías y por qué?\n\nSi aciertas las 3, te ganas tu dulce favorito."
  },
  {
    dia: 17,
    titulo: "Un mensaje secreto para ti 🎥",
    mensaje: "Grabé algo cortito especialmente para hoy porque quería recordarte cuánto te quiero de una forma diferente.",
    textoBoton: "Ver video / audio secreto 🎬",
    urlBoton: "https://drive.google.com/"
  },
  {
    dia: 18,
    titulo: "Plan tranquilo sin celulares 📵",
    mensaje: "A veces el mejor regalo es desconectarnos del mundo un rato. Solo tú, yo, caminar, ver el atardecer o conversar escuchando música.",
    vale: "1 Tarde tranquila sin celulares, solo para nosotros dos."
  },
  {
    dia: 19,
    titulo: "Un meme para alegrarte el día 🐱",
    mensaje: "Porque no todo tiene que ser cursilería... este literalmente somos nosotros.",
    imagenSorpresa: "img/sorpresa-19.jpg"
  },
  {
    dia: 20,
    titulo: "Nuestros planes para el próximo año 🗺️",
    mensaje: "4 cosas que quiero hacer contigo el año que viene:\n\n1. Primero que nada, seguir compartiendo cada momento de nuestra vida y siempre tenernos el uno al otro, siempre, a pesar de los obstaculos que nos ponga la vida siempre seguir escogiendonos el uno al otro❤️‍🔥😻.\n2. Con el tiempo seguir amandonos cada día más en los días buenos y malos💕🥹.\n3. Este próximo año, quiero que nos conozcamos mejor aún y seguir creciendo juntos como personas🩷🥹.\n4. Celebrar juntos todas nuestras victorias, ya sean grandes o pequeñas, no importa porque lo único que importa es cada hito, porque es bonito ver crecer a la persona que conozco desde niña y que me tiene tan enamorada😻💕."
  },
  {
    dia: 21,
    titulo: "Hoy yo invito 💳✨",
    mensaje: "Guarda tu billetera hoy. Este vale cubre una salida sencilla o ese detallito que llevas días viendo con ganas.",
    vale: "1 Salida invitado completamente por mí."
  },
  {
    dia: 22,
    titulo: "Pregunta para recordar 💭",
    mensaje: "Antes de que termine el año, quiero saber algo:\n\nRespóndeme por chat: ¿Cuál fue tu momento favorito de nosotros en todo este año?"
  },
  {
    dia: 23,
    titulo: "Carta de agradecimiento ✉️",
    mensaje: "Falta solo un día para Navidad y quería darte las gracias por haber estado conmigo en los días buenos, en los días ocupados y en los difíciles. Gracias por tu paciencia, tu cariño y por hacer este año mucho más bonito. Quiero de verdad que sepas lo mucho que te amo y lo feliz que me hace tenerte a mi lado, de verdad yo si me miro casandome contigo y formando una familia tan bonita con una niña preciosa como tú con esos ojos tan lindos como los que tienes tú mi amor, te quiero dar las gracias por todo el empeño que haz puesto de tu parte para que nuestra relación funcione y que sigamos creciendo juntos como pareja y como personas, te amo con todo mi corazón y espero que este regalo te guste tanto como a mí me gustó hacerlo para ti 🥹💕. Y también quiero que sepas que me siento muy afortunada de tener a alguien como tú en mi vida, alguien que me hace sentir amada y valorada todos los días. Gracias por ser mi compañero, mi confidente y mi mejor amigo. Te amo con todo mi corazón y estoy emocionada por todo lo que nos espera en el futuro juntos. Espero seguir compartiendo cada día contigo miamor porque de verdad yo también te amo mucho y siempre estaré para ti cuando me necesites y cuando no puedas más, seré tu sostén para que no desmayes amor, siempre estaré ahí contigo, en las buenas, en las malas y en las peores, porque lo que he aprendido de nuestra relación es que juntos somos invencibles y seguir más años juntos siendo una pareja unida siempre 🎄❤️✨"
  },
  {
    dia: 24,
    titulo: "¡Feliz Nochebuena, mi amor! 🎄🎁",
    mensaje: "¡Llegamos al día 24! Gracias por abrir cada puertita conmigo. Eres el mejor regalo que me pudo dar Dios, ponerte en mi camino y hacerme muy feliz y demostrarme de todas las formas tu amor, espero que tu también te sientas de la misma manera miamor, porque he puesto mucho empeño para mejorar cada día por ti, por mi y por nuestra relación para que sea nuestro lugar seguro y tengas a donde acudir siempre miamor, yo siempre estaré aquí para ti, nunca lo olvides 🥹💚✨.\n\nPista de tu regalo: Es pequeña, cabe en la palma de tu mano y promete acompañarte en cada salida y en cada plan del próximo año."
  }
];

// =========================================================================
// 3. SOLO CUADRADOS EXACTOS (20 NORMALES 1x1 + 4 GRANDES 2x2)
// =========================================================================
const DISENO_PUERTAS = [
  { dia: 14, tamano: "" },
  { dia: 1,  tamano: "size-large" },
  { dia: 8,  tamano: "" },
  { dia: 19, tamano: "" },
  { dia: 3,  tamano: "" },
  { dia: 9,  tamano: "" },
  { dia: 5,  tamano: "" },
  { dia: 16, tamano: "" },
  { dia: 21, tamano: "" },
  { dia: 12, tamano: "size-large" },
  { dia: 2,  tamano: "" },
  { dia: 17, tamano: "" },
  { dia: 24, tamano: "size-grand" },
  { dia: 6,  tamano: "" },
  { dia: 22, tamano: "" },
  { dia: 15, tamano: "" },
  { dia: 4,  tamano: "" },
  { dia: 20, tamano: "" },
  { dia: 18, tamano: "size-large" },
  { dia: 7,  tamano: "" },
  { dia: 13, tamano: "" },
  { dia: 23, tamano: "" },
  { dia: 11, tamano: "" },
  { dia: 10, tamano: "" }
];

const BOW_SVG = `
  <svg class="ribbon-bow" viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 22C24 10 8 6 6 16C4 26 20 26 32 22Z" fill="rgba(255, 250, 238, 0.92)" stroke="#d4af37" stroke-width="1.6"/>
    <path d="M32 22C40 10 56 6 58 16C60 26 44 26 32 22Z" fill="rgba(255, 250, 238, 0.92)" stroke="#d4af37" stroke-width="1.6"/>
    <path d="M29 24L18 40L24 38L31 25Z" fill="rgba(243, 226, 179, 0.92)" stroke="#d4af37" stroke-width="1.3"/>
    <path d="M35 24L46 40L40 38L33 25Z" fill="rgba(243, 226, 179, 0.92)" stroke="#d4af37" stroke-width="1.3"/>
    <rect x="27" y="17" width="10" height="10" rx="3" fill="#fffdf7" stroke="#d4af37" stroke-width="1.7"/>
  </svg>
`;

const STORAGE_KEY = "adviento_novio_abiertos_v1";
let puertasAbiertas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let sonidoActivo = true;

const gridEl = document.getElementById("calendar-grid");
const progressEl = document.getElementById("progress-count");
const vouchersBtn = document.getElementById("vouchers-btn");
const vouchersCountEl = document.getElementById("vouchers-count");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const vouchersModalOverlay = document.getElementById("vouchers-modal-overlay");
const vouchersClose = document.getElementById("vouchers-close");
const vouchersListEl = document.getElementById("vouchers-list");
const waxSealEl = document.getElementById("wax-seal");
const toastEl = document.getElementById("toast");
const soundToggleBtn = document.getElementById("sound-toggle");
const testBanner = document.getElementById("test-mode-banner");
const resetBtn = document.getElementById("reset-btn");

if (waxSealEl) {
  waxSealEl.textContent = INICIALES_SELLO;
}

if (MODO_PRUEBA) {
  testBanner?.classList.remove("hidden");
  resetBtn?.classList.remove("hidden");
}

function estaDesbloqueado(dia) {
  if (MODO_PRUEBA) return true;
  const hoy = new Date();
  const mes = hoy.getMonth();
  const diaMes = hoy.getDate();
  if (mes === 11) {
    return dia <= diaMes;
  }
  return false;
}

function esDiaDeHoy(dia) {
  const hoy = new Date();
  return hoy.getMonth() === 11 && hoy.getDate() === dia;
}

function obtenerValesDesbloqueados() {
  return sorpresas
    .filter((item) => item.vale && puertasAbiertas.includes(item.dia))
    .sort((a, b) => a.dia - b.dia);
}

function actualizarProgreso() {
  progressEl.textContent = `${puertasAbiertas.length} / 24`;
  if (vouchersCountEl) {
    vouchersCountEl.textContent = obtenerValesDesbloqueados().length;
  }
}

let toastTimeout;
function mostrarToast(mensaje) {
  toastEl.textContent = mensaje;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 3200);
}

function reproducirSonido(tipo) {
  if (!sonidoActivo) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;

    if (tipo === "abrir") {
      const notas = [523.25, 659.25, 783.99, 1046.5];
      notas.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.08, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.65);
      });
    } else if (tipo === "bloqueado") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(120, now + 0.18);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch (e) {}
}

function abrirModal(info) {
  document.getElementById("modal-day-badge").textContent = `Día ${info.dia} de Diciembre`;
  document.getElementById("modal-title").textContent = info.titulo;
  document.getElementById("modal-message").textContent = info.mensaje;

  const imgWrapper = document.getElementById("modal-img-wrapper");
  const imgEl = document.getElementById("modal-img");
  if (info.imagenSorpresa) {
    imgEl.src = info.imagenSorpresa;
    imgWrapper.classList.remove("hidden");
    imgEl.onerror = () => imgWrapper.classList.add("hidden");
  } else {
    imgWrapper.classList.add("hidden");
  }

  const voucherBox = document.getElementById("modal-voucher");
  const voucherText = document.getElementById("voucher-text");
  if (info.vale) {
    voucherText.textContent = info.vale;
    voucherBox.classList.remove("hidden");
  } else {
    voucherBox.classList.add("hidden");
  }

  const actionWrapper = document.getElementById("modal-action-wrapper");
  const actionBtn = document.getElementById("modal-btn");
  if (info.textoBoton && info.urlBoton) {
    actionBtn.textContent = info.textoBoton;
    actionBtn.href = info.urlBoton;
    actionWrapper.classList.remove("hidden");
  } else {
    actionWrapper.classList.add("hidden");
  }

  modalOverlay.classList.remove("hidden");
}

function abrirBaulVales() {
  if (!vouchersModalOverlay || !vouchersListEl) return;
  const vales = obtenerValesDesbloqueados();
  vouchersListEl.innerHTML = "";

  if (vales.length === 0) {
    vouchersListEl.innerHTML = `
      <p class="empty-vouchers">
        Aún no has descubierto ningún vale.<br>
        ¡Sigue abriendo las puertitas de diciembre para coleccionar tus premios! 🎄
      </p>
    `;
  } else {
    vales.forEach((item) => {
      const card = document.createElement("div");
      card.className = "voucher-item-card";
      card.innerHTML = `
        <div class="voucher-item-header">
          <span class="voucher-item-day">Día ${item.dia}</span>
          <span class="voucher-item-status">✨ Disponible para canjear</span>
        </div>
        <div class="voucher-item-title">${item.titulo}</div>
        <p class="voucher-item-desc">${item.vale}</p>
      `;
      vouchersListEl.appendChild(card);
    });
  }

  vouchersModalOverlay.classList.remove("hidden");
}

function renderizarCalendario() {
  gridEl.innerHTML = "";

  DISENO_PUERTAS.forEach(({ dia: numeroDia, tamano }) => {
    const info = sorpresas.find((item) => item.dia === numeroDia);
    const desbloqueado = estaDesbloqueado(numeroDia);
    const yaAbierto = puertasAbiertas.includes(numeroDia);
    const esHoy = esDiaDeHoy(numeroDia);

    const doorWrapper = document.createElement("div");
    doorWrapper.className = `door-wrapper ${tamano} ${yaAbierto ? "is-open" : ""} ${esHoy ? "is-today" : ""}`.trim();

    const interior = document.createElement("div");
    interior.className = "door-interior";
    interior.innerHTML = `
      <span class="open-icon">✨</span>
      <span class="open-label">Día ${numeroDia}<br>Ver carta</span>
    `;

    const cover = document.createElement("div");
    cover.className = "door-cover";

    const artFrame = document.createElement("div");
    artFrame.className = "door-art-frame";

    const img = document.createElement("img");
    img.src = `img/tapa-${numeroDia}${EXTENSION_TAPITAS}`;
    img.alt = `Día ${numeroDia}`;
    img.onerror = function () {
      this.style.display = "none";
    };

    artFrame.appendChild(img);

    const ribbon = document.createElement("div");
    ribbon.className = "door-ribbon";
    ribbon.innerHTML = BOW_SVG;

    const badge = document.createElement("span");
    badge.className = "day-number";
    badge.textContent = numeroDia;

    cover.appendChild(artFrame);
    cover.appendChild(ribbon);
    cover.appendChild(badge);

    if (numeroDia === 24) {
      const grandTag = document.createElement("span");
      grandTag.className = "grand-day-tag";
      grandTag.textContent = "EL GRAN DÍA";
      cover.appendChild(grandTag);
    }

    if (!desbloqueado) {
      const lock = document.createElement("span");
      lock.className = "lock-badge";
      lock.textContent = "🔒";
      cover.appendChild(lock);
    }

    doorWrapper.appendChild(interior);
    doorWrapper.appendChild(cover);

    doorWrapper.addEventListener("click", () => {
      if (!estaDesbloqueado(numeroDia)) {
        reproducirSonido("bloqueado");
        doorWrapper.classList.remove("shake");
        void doorWrapper.offsetWidth;
        doorWrapper.classList.add("shake");
        mostrarToast(`🤫 ¡Aún no! Esta carta se abre el ${numeroDia} de diciembre 🎄`);
        return;
      }

      if (!puertasAbiertas.includes(numeroDia)) {
        puertasAbiertas.push(numeroDia);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(puertasAbiertas));
        doorWrapper.classList.add("is-open");
        actualizarProgreso();
        reproducirSonido("abrir");
        setTimeout(() => abrirModal(info), 450);
      } else {
        abrirModal(info);
      }
    });

    gridEl.appendChild(doorWrapper);
  });

  actualizarProgreso();
}

modalClose.addEventListener("click", () => modalOverlay.classList.add("hidden"));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.add("hidden");
});

vouchersBtn?.addEventListener("click", abrirBaulVales);
vouchersClose?.addEventListener("click", () => vouchersModalOverlay?.classList.add("hidden"));
vouchersModalOverlay?.addEventListener("click", (e) => {
  if (e.target === vouchersModalOverlay) vouchersModalOverlay.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalOverlay.classList.add("hidden");
    vouchersModalOverlay?.classList.add("hidden");
  }
});

soundToggleBtn.addEventListener("click", () => {
  sonidoActivo = !sonidoActivo;
  soundToggleBtn.textContent = sonidoActivo ? "🔊 Sonido: ON" : "🔇 Sonido: OFF";
});

resetBtn?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  puertasAbiertas = [];
  renderizarCalendario();
  mostrarToast("✨ Todas las puertas y vales se han reiniciado");
});

// =========================================================================
// 4. LLUVIA NAVIDEÑA: POCA NIEVE + GRINCH + ARBOLITOS + BASTONES + GALLETAS
// =========================================================================
function dibujarGrinch(ctx, size) {
  const s = size / 40;
  ctx.save();
  ctx.scale(s, s);

  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.bezierCurveTo(10, -11, 12, -2, 15, 4);
  ctx.bezierCurveTo(18, 10, 12, 17, 0, 17);
  ctx.bezierCurveTo(-12, 17, -18, 10, -15, 4);
  ctx.bezierCurveTo(-12, -2, -10, -11, 0, -11);
  ctx.fillStyle = "#76cc38";
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = "#3f7d14";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-11, -9);
  ctx.quadraticCurveTo(2, -23, 16, -15);
  ctx.lineTo(10, -8);
  ctx.closePath();
  ctx.fillStyle = "#d92b3a";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(17, -14, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.beginPath();
  ctx.roundRect(-12, -12, 24, 4.5, 2.5);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.fillStyle = "#ffe64d";
  ctx.beginPath();
  ctx.ellipse(-4.8, -1.5, 3.2, 2.1, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(4.8, -1.5, 3.2, 2.1, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#9e1922";
  ctx.beginPath();
  ctx.arc(-4.5, -1.5, 1.2, 0, Math.PI * 2);
  ctx.arc(4.5, -1.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-8.5, -5.2);
  ctx.lineTo(-1.5, -3);
  ctx.moveTo(8.5, -5.2);
  ctx.lineTo(1.5, -3);
  ctx.strokeStyle = "#2d5c0d";
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 3, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = "#3f7d14";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-10, 7.5);
  ctx.quadraticCurveTo(0, 14.5, 10, 7.5);
  ctx.strokeStyle = "#2d5c0d";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  ctx.restore();
}

function dibujarArbol(ctx, size) {
  const s = size / 40;
  ctx.save();
  ctx.scale(s, s);

  ctx.fillStyle = "#7a4b2a";
  ctx.fillRect(-3.2, 11, 6.4, 6);

  const capas = [
    { top: -14, bottom: -1, halfW: 9, color: "#34d178" },
    { top: -6,  bottom: 6,  halfW: 12.5, color: "#27b564" },
    { top: 1,   bottom: 12, halfW: 15.5, color: "#1d9450" }
  ];
  capas.forEach((c) => {
    ctx.beginPath();
    ctx.moveTo(0, c.top);
    ctx.lineTo(c.halfW, c.bottom);
    ctx.lineTo(-c.halfW, c.bottom);
    ctx.closePath();
    ctx.fillStyle = c.color;
    ctx.fill();
  });

  ctx.beginPath();
  ctx.arc(0, -15.5, 3, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd94a";
  ctx.fill();

  const esferas = [
    { x: -3, y: -3, color: "#ff4d5e" },
    { x: 4,  y: 3,  color: "#ffd94a" },
    { x: -5, y: 8,  color: "#ffffff" },
    { x: 5,  y: 9,  color: "#ff4d5e" }
  ];
  esferas.forEach((e) => {
    ctx.beginPath();
    ctx.arc(e.x, e.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = e.color;
    ctx.fill();
  });

  ctx.restore();
}

function dibujarBaston(ctx, size) {
  const s = size / 40;
  ctx.save();
  ctx.scale(s, s);

  const trazoBaston = () => {
    ctx.beginPath();
    ctx.moveTo(-3, 14);
    ctx.lineTo(-3, -6);
    ctx.arc(4, -6, 7, Math.PI, 0, false);
    ctx.lineTo(11, -3);
  };

  trazoBaston();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6.5;
  ctx.lineCap = "round";
  ctx.stroke();

  trazoBaston();
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 6.5;
  ctx.setLineDash([4.5, 4.5]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

function dibujarGalleta(ctx, size) {
  const s = size / 40;
  ctx.save();
  ctx.scale(s, s);

  ctx.fillStyle = "#c97e38";
  ctx.strokeStyle = "#8a4f1b";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(-12, -1);
  ctx.lineTo(12, -1);
  ctx.moveTo(-5, 6);
  ctx.lineTo(-7, 15);
  ctx.moveTo(5, 6);
  ctx.lineTo(7, 15);
  ctx.strokeStyle = "#c97e38";
  ctx.lineWidth = 5.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 2, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -9, 6.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-2.2, -10, 1.1, 0, Math.PI * 2);
  ctx.arc(2.2, -10, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, -8, 2.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.fillStyle = "#e63946";
  ctx.beginPath();
  ctx.arc(0, 0.5, 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2ecc71";
  ctx.beginPath();
  ctx.arc(0, 4.8, 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function iniciarNieve() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const copos = Array.from({ length: 22 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.4 + 1,
    speedY: Math.random() * 0.7 + 0.3,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.55 + 0.25
  }));

  const tiposFiguras = ["grinch", "arbol", "baston", "galleta"];
  const figuras = Array.from({ length: 20 }, (_, i) => ({
    tipo: tiposFiguras[i % tiposFiguras.length],
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 10 + 22,
    speedY: Math.random() * 0.65 + 0.35,
    swayOffset: Math.random() * Math.PI * 2,
    swaySpeed: Math.random() * 0.015 + 0.008,
    angle: (Math.random() - 0.5) * 0.4,
    spin: (Math.random() - 0.5) * 0.008,
    opacity: Math.random() * 0.25 + 0.65
  }));

  function animar() {
    ctx.clearRect(0, 0, width, height);

    copos.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${c.opacity})`;
      ctx.fill();

      c.y += c.speedY;
      c.x += c.speedX;

      if (c.y > height) {
        c.y = -5;
        c.x = Math.random() * width;
      }
      if (c.x > width) c.x = 0;
      if (c.x < 0) c.x = width;
    });

    figuras.forEach((f) => {
      f.y += f.speedY;
      f.swayOffset += f.swaySpeed;
      f.angle += f.spin;
      const xActual = f.x + Math.sin(f.swayOffset) * 18;

      ctx.save();
      ctx.translate(xActual, f.y);
      ctx.rotate(f.angle);
      ctx.globalAlpha = f.opacity;

      if (f.tipo === "grinch") dibujarGrinch(ctx, f.size);
      else if (f.tipo === "arbol") dibujarArbol(ctx, f.size);
      else if (f.tipo === "baston") dibujarBaston(ctx, f.size);
      else if (f.tipo === "galleta") dibujarGalleta(ctx, f.size);

      ctx.restore();

      if (f.y > height + 30) {
        f.y = -30;
        f.x = Math.random() * width;
      }
    });

    requestAnimationFrame(animar);
  }
  animar();
}

renderizarCalendario();
iniciarNieve();