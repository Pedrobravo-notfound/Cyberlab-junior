const STORAGE_KEY = "cyberlab-junior-progress";

const introMarkup = `
  <div class="welcome-badge">Academia operativa</div>
  <h3>Entrenamiento guiado, no examen sorpresa</h3>
  <p>
    Cada misión te presenta una situación común para perfiles junior: correos sospechosos,
    higiene de contraseñas, decisiones de acceso y respuesta inicial a incidentes.
  </p>
  <div class="welcome-grid">
    <article>
      <strong>1.</strong>
      <span>Lee el contexto y detecta la señal importante.</span>
    </article>
    <article>
      <strong>2.</strong>
      <span>Elige una acción y valida tu razonamiento.</span>
    </article>
    <article>
      <strong>3.</strong>
      <span>Revisa la explicación para reforzar el criterio técnico.</span>
    </article>
  </div>
`;

const missions = [
  {
    id: "phishing",
    title: "Triage de phishing",
    tag: "Correo",
    duration: "6 min",
    level: "Base",
    badge: "Radar de phishing",
    description:
      "Aprende a detectar señales comunes en correos sospechosos sin caer en falsas urgencias.",
    challenges: [
      {
        type: "single",
        question: "Llega un correo de 'Soporte Microsoft 365' pidiendo validar tu cuenta. ¿Qué señal pesa más?",
        context:
          "El mensaje dice que tu buzón será suspendido hoy. El remitente visible es confiable, pero el enlace apunta a 'm365-security-check.info/login'.",
        extra:
          "Piensa en el punto que te permite decidir con menos ambigüedad, no solo en el tono del mensaje.",
        options: [
          {
            title: "La urgencia del mensaje",
            copy: "Los atacantes suelen presionar para que actúes rápido.",
          },
          {
            title: "El dominio del enlace",
            copy: "La URL no coincide con el proveedor legítimo y es la señal técnica más clara.",
          },
          {
            title: "El uso del logo corporativo",
            copy: "Los logos pueden copiarse con facilidad y no prueban legitimidad.",
          },
          {
            title: "El saludo genérico",
            copy: "Ayuda a sospechar, pero no siempre es determinante por sí solo.",
          },
        ],
        correct: 1,
        points: 120,
        explanation:
          "La mejor evidencia es el dominio real del enlace. La urgencia y el saludo ayudan, pero la URL es el indicador técnico más fiable en este caso.",
      },
      {
        type: "multi",
        question: "Antes de reportar o bloquear el correo, ¿qué acciones son correctas?",
        context:
          "Quieres revisar el mensaje sin activar contenido ni comprometer tu equipo.",
        options: [
          {
            title: "Pasar el cursor sobre el enlace sin abrirlo",
            copy: "Permite ver el destino real antes de interactuar.",
          },
          {
            title: "Abrir el adjunto para confirmar si es falso",
            copy: "Eso aumenta el riesgo si el archivo tiene contenido malicioso.",
          },
          {
            title: "Revisar encabezados o datos del remitente si están disponibles",
            copy: "Puede aportar contexto adicional para el análisis.",
          },
          {
            title: "Reportarlo por el canal interno definido",
            copy: "Escalar por el procedimiento correcto mejora la respuesta del equipo.",
          },
        ],
        correct: [0, 2, 3],
        points: 150,
        explanation:
          "Investigar de forma segura y seguir el canal interno es la mejor práctica. Abrir el adjunto 'para comprobar' es justo lo que conviene evitar.",
      },
    ],
  },
  {
    id: "passwords",
    title: "Higiene de contraseñas",
    tag: "Acceso",
    duration: "7 min",
    level: "Base",
    badge: "Arquitecto de claves",
    description:
      "Distingue entre una contraseña solo compleja y una credencial realmente robusta y utilizable.",
    challenges: [
      {
        type: "single",
        question: "¿Cuál de estas contraseñas sería mejor para una cuenta crítica?",
        context:
          "Buscas una opción fuerte, única y razonable para usar con un gestor de contraseñas.",
        options: [
          {
            title: "Admin2026!",
            copy: "Tiene mayúsculas y símbolos, pero es predecible y demasiado corta.",
          },
          {
            title: "J1r4f4$Azul",
            copy: "Es más variada, pero sigue siendo relativamente corta y memorizable por patrones.",
          },
          {
            title: "museo-lago-marfil-linterna-84",
            copy: "Una frase larga y única suele ofrecer mucha mejor resistencia.",
          },
          {
            title: "MiEmpresa#123",
            copy: "Relacionar la clave con la empresa facilita ataques por contexto.",
          },
        ],
        correct: 2,
        points: 120,
        explanation:
          "La longitud y unicidad pesan mucho más que adornar una palabra conocida con números y símbolos. Las frases largas son una base excelente.",
      },
      {
        type: "multi",
        question: "Selecciona las prácticas que sí fortalecen tu gestión de credenciales.",
        context:
          "Tu equipo quiere reducir el riesgo de reutilización y de robo de cuentas.",
        options: [
          {
            title: "Usar un gestor de contraseñas",
            copy: "Facilita claves únicas y largas para cada servicio.",
          },
          {
            title: "Reutilizar una clave robusta en cinco servicios",
            copy: "Si un servicio cae, arrastras el riesgo a todos los demás.",
          },
          {
            title: "Activar MFA cuando esté disponible",
            copy: "Añade una barrera extra si la contraseña se expone.",
          },
          {
            title: "Compartir la contraseña por chat interno si es urgente",
            copy: "La urgencia no elimina el riesgo de exposición y auditoría deficiente.",
          },
        ],
        correct: [0, 2],
        points: 150,
        explanation:
          "Una buena política de credenciales combina contraseñas únicas con MFA. Reutilizar o compartir claves erosiona esa defensa.",
      },
    ],
  },
  {
    id: "access",
    title: "Decisiones de acceso",
    tag: "Identidad",
    duration: "8 min",
    level: "Intermedio",
    badge: "Guardián de acceso",
    description:
      "Practica cómo responder cuando alguien pide acceso rápido a un sistema sensible.",
    challenges: [
      {
        type: "single",
        question: "Un compañero escribe por chat: 'Estoy fuera de VPN, pásame tu código MFA'. ¿Qué haces?",
        context:
          "Dice tener una demo importante en 10 minutos y asegura que luego cambiará la contraseña.",
        options: [
          {
            title: "Lo compartes una sola vez por la urgencia",
            copy: "La presión del tiempo no justifica romper un control de seguridad.",
          },
          {
            title: "Pides aprobación verbal de su jefe y luego compartes el código",
            copy: "Aunque el jefe lo acepte, compartir MFA sigue siendo una mala práctica.",
          },
          {
            title: "No compartes el código y rediriges al proceso oficial de soporte",
            copy: "Proteges la cuenta y mantienes la trazabilidad correcta.",
          },
          {
            title: "Le prestas tu sesión iniciada durante unos minutos",
            copy: "Eso elimina trazabilidad y expone tu identidad técnica.",
          },
        ],
        correct: 2,
        points: 140,
        explanation:
          "Los factores de autenticación no se comparten. La respuesta profesional es mantener el control y llevar el caso al flujo correcto.",
      },
      {
        type: "sequence",
        question: "Ordena los pasos para validar una solicitud de acceso excepcional.",
        context:
          "Te llega un ticket legítimo, pero con una petición de permisos elevados para producción.",
        extra:
          "Haz clic en las acciones en el orden que usarías. El objetivo es confirmar identidad, necesidad y autorización.",
        options: [
          {
            title: "Confirmar identidad del solicitante",
            copy: "Valida que quien pide acceso es realmente la persona autorizada.",
          },
          {
            title: "Verificar la necesidad y el alcance",
            copy: "Comprueba por qué necesita el acceso y por cuánto tiempo.",
          },
          {
            title: "Revisar aprobación formal o política aplicable",
            copy: "Asegura que existe autorización válida antes de conceder privilegios.",
          },
          {
            title: "Otorgar acceso mínimo y temporal",
            copy: "Aplica menor privilegio y caducidad siempre que sea posible.",
          },
        ],
        correct: [0, 1, 2, 3],
        points: 180,
        explanation:
          "La secuencia correcta confirma identidad primero, valida la necesidad real, revisa la autorización y solo entonces concede acceso mínimo y temporal.",
      },
    ],
  },
  {
    id: "incident",
    title: "Respuesta inicial a incidentes",
    tag: "IR",
    duration: "9 min",
    level: "Intermedio",
    badge: "Primer respondedor",
    description:
      "Prioriza acciones cuando detectas señales de compromiso en un equipo corporativo.",
    challenges: [
      {
        type: "single",
        question: "Un usuario reporta que su laptop abrió ventanas extrañas y ahora está muy lenta. ¿Primer paso?",
        context:
          "No sabes aún si es malware, un script malicioso o un falso positivo.",
        options: [
          {
            title: "Reiniciar el equipo para limpiar la memoria",
            copy: "Reiniciar puede destruir evidencia y no contiene el incidente por sí solo.",
          },
          {
            title: "Aislar el equipo de la red y escalar el caso",
            copy: "Contener sin perder el control es una primera acción prudente.",
          },
          {
            title: "Pedir al usuario que siga trabajando mientras observas",
            copy: "Eso puede agravar el impacto y propagar actividad maliciosa.",
          },
          {
            title: "Desinstalar aplicaciones sospechosas sin documentar nada",
            copy: "Actuar sin contención ni registro complica la investigación.",
          },
        ],
        correct: 1,
        points: 140,
        explanation:
          "La prioridad inicial suele ser contener el posible compromiso y escalar. Después vendrán análisis y remediación con más contexto.",
      },
      {
        type: "single",
        question: "Revisas este fragmento del registro. ¿Qué línea merece mayor atención?",
        context:
          "Necesitas identificar el indicador más atípico para un usuario de oficina.",
        extraType: "terminal",
        extra:
          "08:10 login user=acosta src=10.20.4.18\n08:14 file_sync user=acosta target=share-finanzas\n08:18 powershell.exe -EncodedCommand SQBFAFgA...\n08:19 dns_query host=cdn.office-updates.net",
        options: [
          {
            title: "08:10 login user=acosta src=10.20.4.18",
            copy: "Parece un inicio de sesión normal en red interna.",
          },
          {
            title: "08:14 file_sync user=acosta target=share-finanzas",
            copy: "Puede ser válido según funciones del usuario.",
          },
          {
            title: "08:18 powershell.exe -EncodedCommand SQBFAFgA...",
            copy: "El uso de comandos codificados suele justificar revisión inmediata.",
          },
          {
            title: "08:19 dns_query host=cdn.office-updates.net",
            copy: "Por sí sola no es la señal más fuerte de compromiso.",
          },
        ],
        correct: 2,
        points: 170,
        explanation:
          "Una ejecución de PowerShell con EncodedCommand es una señal que merece investigación prioritaria, especialmente en estaciones de trabajo comunes.",
      },
    ],
  },
];

const badgeCatalog = missions.map((mission) => mission.badge);

const defaultState = {
  score: 0,
  correctAnswers: 0,
  completedMissions: [],
  answers: {},
  currentMissionId: null,
};

let state = loadState();
let activeMissionIndex = 0;
let activeChallengeIndex = 0;
let selectedAnswers = [];
let sequenceSelection = [];
let validatedCurrentChallenge = false;

const missionList = document.getElementById("mission-list");
const stageTitle = document.getElementById("stage-title");
const welcomeState = document.getElementById("welcome-state");
const challengeShell = document.getElementById("challenge-shell");
const challengeMission = document.getElementById("challenge-mission");
const challengeQuestion = document.getElementById("challenge-question");
const challengeCounter = document.getElementById("challenge-counter");
const challengeContext = document.getElementById("challenge-context");
const challengeExtra = document.getElementById("challenge-extra");
const optionsGrid = document.getElementById("options-grid");
const feedbackBox = document.getElementById("feedback-box");
const nextStepButton = document.getElementById("next-step");
const checkAnswerButton = document.getElementById("check-answer");
const sequenceBuilder = document.getElementById("sequence-builder");
const sequenceSlots = document.getElementById("sequence-slots");
const clearSequenceButton = document.getElementById("clear-sequence");

const heroMissions = document.getElementById("hero-missions");
const heroScore = document.getElementById("hero-score");
const heroRank = document.getElementById("hero-rank");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const scoreValue = document.getElementById("score-value");
const correctValue = document.getElementById("correct-value");
const rankValue = document.getElementById("rank-value");
const badgeList = document.getElementById("badge-list");
const summaryTitle = document.getElementById("summary-title");
const summaryText = document.getElementById("summary-text");
const startTrainingButton = document.getElementById("start-training");
const resetProgressButton = document.getElementById("reset-progress");

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...defaultState };
    const parsed = JSON.parse(saved);
    return {
      ...defaultState,
      ...parsed,
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
    };
  } catch (error) {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getRank() {
  if (state.score >= 900) return "Junior Defender";
  if (state.score >= 650) return "Operador Promesa";
  if (state.score >= 350) return "Analista en Progreso";
  if (state.score > 0) return "Explorador de Riesgos";
  return "En preparación";
}

function getSummary() {
  const completed = state.completedMissions.length;

  if (completed === 0) {
    return {
      title: "Aún no hay suficiente actividad",
      text: "Completa las misiones para recibir una lectura más precisa sobre tu criterio operativo.",
    };
  }

  if (state.score >= 900) {
    return {
      title: "Buen criterio para un perfil junior",
      text: "Ya priorizas señales útiles, entiendes controles de acceso y sabes contener incidentes sin improvisar demasiado.",
    };
  }

  if (state.score >= 650) {
    return {
      title: "Base sólida con margen para afinar",
      text: "Vas bien. Lo siguiente es reducir errores bajo presión y mejorar tu disciplina al validar acceso y escalar incidentes.",
    };
  }

  return {
    title: "La base está en construcción",
    text: "Tu progreso ya es útil. Repite las misiones y céntrate en justificar cada decisión, no solo en acertar la opción.",
  };
}

function getCurrentMission() {
  return missions[activeMissionIndex];
}

function getCurrentChallenge() {
  return getCurrentMission().challenges[activeChallengeIndex];
}

function missionHasBadge(badge) {
  return state.completedMissions.some((missionId) => {
    const mission = missions.find((item) => item.id === missionId);
    return mission && mission.badge === badge;
  });
}

function renderMissions() {
  missionList.innerHTML = "";

  missions.forEach((mission, missionIndex) => {
    const completed = state.completedMissions.includes(mission.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `mission-card ${missionIndex === activeMissionIndex ? "is-active" : ""} ${completed ? "is-complete" : ""}`;
    card.innerHTML = `
      <div class="mission-topline">
        <span class="mission-tag">${mission.tag}</span>
        <span class="mission-status">${completed ? "Completada" : "Disponible"}</span>
      </div>
      <h3>${mission.title}</h3>
      <p>${mission.description}</p>
      <div class="mission-meta">
        <span>${mission.level}</span>
        <span>${mission.duration}</span>
        <span>${mission.challenges.length} retos</span>
      </div>
    `;
    card.addEventListener("click", () => {
      activeMissionIndex = missionIndex;
      activeChallengeIndex = 0;
      state.currentMissionId = mission.id;
      selectedAnswers = [];
      sequenceSelection = [];
      validatedCurrentChallenge = false;
      saveState();
      renderMissions();
      renderChallenge();
    });
    missionList.appendChild(card);
  });
}

function renderDashboard() {
  const completed = state.completedMissions.length;
  const total = missions.length;
  const progress = Math.round((completed / total) * 100);
  const rank = getRank();
  const summary = getSummary();

  heroMissions.textContent = `${completed} / ${total}`;
  heroScore.textContent = String(state.score);
  heroRank.textContent = rank;

  progressPercent.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;
  scoreValue.textContent = String(state.score);
  correctValue.textContent = String(state.correctAnswers);
  rankValue.textContent = rank;

  badgeList.innerHTML = "";
  badgeCatalog.forEach((badge) => {
    const pill = document.createElement("div");
    pill.className = `badge-pill ${missionHasBadge(badge) ? "earned" : ""}`;
    pill.textContent = badge;
    badgeList.appendChild(pill);
  });

  summaryTitle.textContent = summary.title;
  summaryText.textContent = summary.text;
}

function renderExtra(challenge) {
  challengeExtra.innerHTML = "";

  if (!challenge.extra) return;

  const box = document.createElement("div");
  box.className = challenge.extraType === "terminal" ? "terminal-box" : "context-box";

  if (challenge.extraType === "terminal") {
    const pre = document.createElement("pre");
    pre.textContent = challenge.extra;
    pre.style.margin = "0";
    pre.style.whiteSpace = "pre-wrap";
    box.appendChild(pre);
  } else {
    box.textContent = challenge.extra;
  }

  challengeExtra.appendChild(box);
}

function renderSequenceSlots() {
  sequenceSlots.innerHTML = "";

  if (!sequenceSelection.length) {
    const empty = document.createElement("div");
    empty.className = "option-copy";
    empty.textContent = "Todavía no has seleccionado un orden.";
    sequenceSlots.appendChild(empty);
    return;
  }

  sequenceSelection.forEach((optionIndex, position) => {
    const option = getCurrentChallenge().options[optionIndex];
    const chip = document.createElement("div");
    chip.className = "sequence-chip";
    chip.innerHTML = `<span class="sequence-index">${position + 1}</span>${option.title}`;
    sequenceSlots.appendChild(chip);
  });
}

function renderOptions(challenge) {
  optionsGrid.innerHTML = "";
  sequenceBuilder.classList.toggle("hidden", challenge.type !== "sequence");

  challenge.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = challenge.type === "sequence" ? "sequence-choice" : "option-btn";

    if (selectedAnswers.includes(index) || sequenceSelection.includes(index)) {
      button.classList.add("selected");
    }

    button.innerHTML = `
      <span class="option-title">${option.title}</span>
      <span class="option-copy">${option.copy}</span>
    `;

    if (challenge.type === "sequence") {
      button.addEventListener("click", () => handleSequenceChoice(index, challenge.correct.length));
    } else {
      button.addEventListener("click", () => handleOptionChoice(challenge.type, index));
    }

    optionsGrid.appendChild(button);
  });

  if (challenge.type === "sequence") {
    renderSequenceSlots();
  }
}

function renderChallenge() {
  const mission = getCurrentMission();
  const challenge = getCurrentChallenge();

  stageTitle.textContent = mission.title;
  welcomeState.classList.add("hidden");
  challengeShell.classList.remove("hidden");
  feedbackBox.classList.add("hidden");
  nextStepButton.classList.add("hidden");
  checkAnswerButton.classList.remove("hidden");

  challengeMission.textContent = `${mission.tag} · ${mission.level}`;
  challengeQuestion.textContent = challenge.question;
  challengeCounter.textContent = `Reto ${activeChallengeIndex + 1} de ${mission.challenges.length}`;
  challengeContext.textContent = challenge.context;

  renderExtra(challenge);
  renderOptions(challenge);
}

function handleOptionChoice(type, index) {
  if (validatedCurrentChallenge) return;

  if (type === "single") {
    selectedAnswers = [index];
  } else {
    if (selectedAnswers.includes(index)) {
      selectedAnswers = selectedAnswers.filter((value) => value !== index);
    } else {
      selectedAnswers = [...selectedAnswers, index].sort((a, b) => a - b);
    }
  }

  renderChallenge();
}

function handleSequenceChoice(index, maxLength) {
  if (validatedCurrentChallenge) return;

  if (sequenceSelection.includes(index)) {
    sequenceSelection = sequenceSelection.filter((value) => value !== index);
  } else if (sequenceSelection.length < maxLength) {
    sequenceSelection = [...sequenceSelection, index];
  }

  renderChallenge();
}

function arraysMatch(left, right) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}

function validateCurrentChallenge() {
  const mission = getCurrentMission();
  const challenge = getCurrentChallenge();

  if (validatedCurrentChallenge) return;

  let isCorrect = false;
  let payload = [];

  if (challenge.type === "single") {
    if (!selectedAnswers.length) return;
    payload = [...selectedAnswers];
    isCorrect = selectedAnswers[0] === challenge.correct;
  }

  if (challenge.type === "multi") {
    if (!selectedAnswers.length) return;
    payload = [...selectedAnswers];
    isCorrect = arraysMatch(selectedAnswers, challenge.correct);
  }

  if (challenge.type === "sequence") {
    if (sequenceSelection.length !== challenge.correct.length) return;
    payload = [...sequenceSelection];
    isCorrect = arraysMatch(sequenceSelection, challenge.correct);
  }

  const answerKey = `${mission.id}-${activeChallengeIndex}`;
  const alreadyAnswered = Object.prototype.hasOwnProperty.call(state.answers, answerKey);
  const previousAnswer = state.answers[answerKey];

  if (!alreadyAnswered) {
    state.answers[answerKey] = { correct: isCorrect, response: payload };
    if (isCorrect) {
      state.score += challenge.points;
      state.correctAnswers += 1;
    }
  } else if (!previousAnswer.correct && isCorrect) {
    state.answers[answerKey] = { correct: true, response: payload };
    state.score += challenge.points;
    state.correctAnswers += 1;
  } else {
    state.answers[answerKey] = { correct: previousAnswer.correct, response: payload };
  }

  validatedCurrentChallenge = true;
  feedbackBox.classList.remove("hidden");
  feedbackBox.className = `feedback-box ${isCorrect ? "correct" : "incorrect"}`;
  feedbackBox.textContent = `${isCorrect ? "Respuesta correcta." : "Respuesta mejorable."} ${challenge.explanation}`;

  checkAnswerButton.classList.add("hidden");
  nextStepButton.classList.remove("hidden");

  const isLastChallenge = activeChallengeIndex === mission.challenges.length - 1;
  nextStepButton.textContent = isLastChallenge ? "Cerrar misión" : "Siguiente reto";

  if (isLastChallenge && !state.completedMissions.includes(mission.id)) {
    state.completedMissions = [...state.completedMissions, mission.id];
  }

  saveState();
  renderDashboard();
  renderMissions();
}

function goToNextStep() {
  const mission = getCurrentMission();
  const isLastChallenge = activeChallengeIndex === mission.challenges.length - 1;

  selectedAnswers = [];
  sequenceSelection = [];
  validatedCurrentChallenge = false;

  if (isLastChallenge) {
    challengeShell.classList.add("hidden");
    welcomeState.classList.remove("hidden");
    stageTitle.textContent = `${mission.title} completada`;
    welcomeState.innerHTML = `
      <div class="welcome-badge">Misión cerrada</div>
      <h3>${mission.badge} desbloqueada</h3>
      <p>
        Terminaste <strong>${mission.title}</strong>. Puedes repetirla para repasar conceptos o avanzar
        a otra misión del mapa.
      </p>
      <div class="welcome-grid">
        <article>
          <strong>+</strong>
          <span>Insignia conseguida: ${mission.badge}</span>
        </article>
        <article>
          <strong>${state.score}</strong>
          <span>Puntaje total acumulado hasta ahora.</span>
        </article>
      </div>
    `;
    return;
  }

  activeChallengeIndex += 1;
  renderChallenge();
}

function resetProgress() {
  state = { ...defaultState };
  activeMissionIndex = 0;
  activeChallengeIndex = 0;
  selectedAnswers = [];
  sequenceSelection = [];
  validatedCurrentChallenge = false;
  localStorage.removeItem(STORAGE_KEY);
  welcomeState.innerHTML = introMarkup;
  challengeShell.classList.add("hidden");
  welcomeState.classList.remove("hidden");
  stageTitle.textContent = "Selecciona una misión para comenzar";
  renderMissions();
  renderDashboard();
}

checkAnswerButton.addEventListener("click", validateCurrentChallenge);
nextStepButton.addEventListener("click", goToNextStep);
clearSequenceButton.addEventListener("click", () => {
  if (validatedCurrentChallenge) return;
  sequenceSelection = [];
  renderChallenge();
});
startTrainingButton.addEventListener("click", () => {
  document.querySelector(".mission-column")?.scrollIntoView({ behavior: "smooth", block: "start" });
});
resetProgressButton.addEventListener("click", resetProgress);

welcomeState.innerHTML = introMarkup;
renderMissions();
renderDashboard();
