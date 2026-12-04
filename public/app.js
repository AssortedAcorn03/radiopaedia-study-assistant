const DEFAULT_CARDS = [
  {
    id: 1,
    system: 'Torax',
    modality: 'RX de Tórax',
    question: 'Paciente joven con dolor torácico súbito y disnea. Ausencia de marcas vasculares periféricas y línea pleural visceral visible.',
    answer: 'Neumotórax',
    notes: 'Buscar desplazamiento mediastínico contralateral si es a tensión (emergencia médica).',
    url: 'https://radiopaedia.org/articles/pneumothorax',
    mastered: false
  },
  {
    id: 2,
    system: 'Neuro',
    modality: 'TC de Cráneo sin contraste',
    question: 'Colección extraaxial hiperdensa en forma de semiluna (cóncava) que cruza las líneas de sutura.',
    answer: 'Hematoma subdural agudo',
    notes: 'A diferencia del epidural (biconvexo/lenticular que no cruza suturas), el subdural cruza suturas pero respeta la hoz y el tentorio.',
    url: 'https://radiopaedia.org/articles/subdural-haemorrhage',
    mastered: false
  },
  {
    id: 3,
    system: 'Torax',
    modality: 'Angio-TC Pulmonar',
    question: 'Defecto de llenado intraluminal central ("signo del polo de menta" en corte axial) en arteria pulmonar.',
    answer: 'Tromboembolismo pulmonar (TEP)',
    notes: 'Evaluar también dilatación del ventrículo derecho (ratio VD/VI > 1.0) como signo de sobrecarga.',
    url: 'https://radiopaedia.org/articles/pulmonary-embolism',
    mastered: false
  },
  {
    id: 4,
    system: 'Abdomen',
    modality: 'TC de Abdomen y Pelvis',
    question: 'Estructura tubular ciega en fosa ilíaca derecha > 6 mm, pared engrosada con realce y estriación de la grasa periapendicular.',
    answer: 'Apendicitis aguda',
    notes: 'La presencia de un apendicolito aumenta la probabilidad de perforación.',
    url: 'https://radiopaedia.org/articles/appendicitis',
    mastered: false
  },
  {
    id: 5,
    system: 'Torax',
    modality: 'Angio-TC de Aorta',
    question: 'Flap intimal que separa una luz verdadera de una luz falsa desde la aorta ascendente.',
    answer: 'Disección aórtica Stanford tipo A',
    notes: 'Tipo A involucra aorta ascendente (quirúrgico urgente); Tipo B solo descendente.',
    url: 'https://radiopaedia.org/articles/aortic-dissection',
    mastered: false
  },
  {
    id: 6,
    system: 'Musculoesqueletico',
    modality: 'RX de Muñeca',
    question: 'Fractura de radio distal con angulación dorsal del fragmento distal ("deformidad en dorso de tenedor").',
    answer: 'Fractura de Colles',
    notes: 'Mecanismo típico: caída con mano en extensión (FOOSH).',
    url: 'https://radiopaedia.org/articles/colles-fracture',
    mastered: false
  }
];

let cards = JSON.parse(localStorage.getItem('rp_cards') || 'null') || DEFAULT_CARDS;
let currentIdx = 0;
let quizScore = { correct: 0, total: 0 };
let currentQuizCard = null;

function saveCards() {
  localStorage.setItem('rp_cards', JSON.stringify(cards));
  updateStats();
}

function updateStats() {
  document.getElementById('stat-total').textContent = cards.length;
  document.getElementById('stat-mastered').textContent = cards.filter(c => c.mastered).length;
}

// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// Flashcards
function getFilteredCards() {
  const sys = document.getElementById('filter-system').value;
  return sys === 'all' ? cards : cards.filter(c => c.system === sys);
}

function renderCard() {
  const list = getFilteredCards();
  const fc = document.getElementById('flashcard');
  fc.classList.remove('flipped');

  if (!list.length) {
    document.getElementById('card-question').textContent = 'No hay tarjetas en este sistema.';
    return;
  }
  if (currentIdx >= list.length) currentIdx = 0;
  const c = list[currentIdx];
  document.getElementById('card-system').textContent = c.system;
  document.getElementById('card-modality').textContent = c.modality;
  document.getElementById('card-question').textContent = c.question;
  document.getElementById('card-answer').textContent = c.answer;
  document.getElementById('card-notes').textContent = c.notes || '';
  const link = document.getElementById('card-link');
  link.href = c.url || `https://radiopaedia.org/search?q=${encodeURIComponent(c.answer)}`;
}

document.getElementById('flashcard').addEventListener('click', () => {
  document.getElementById('flashcard').classList.toggle('flipped');
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && document.getElementById('tab-flashcards').classList.contains('active') && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    document.getElementById('flashcard').classList.toggle('flipped');
  }
});

document.querySelectorAll('.rating-bar button').forEach(btn => {
  btn.addEventListener('click', () => {
    const list = getFilteredCards();
    if (!list.length) return;
    const card = list[currentIdx];
    card.mastered = btn.dataset.rate === 'easy';
    saveCards();
    currentIdx = (currentIdx + 1) % list.length;
    renderCard();
  });
});

document.getElementById('filter-system').addEventListener('change', () => {
  currentIdx = 0;
  renderCard();
});

// Modal Nueva Tarjeta
const modal = document.getElementById('card-modal');
document.getElementById('btn-new-card').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('btn-cancel-card').addEventListener('click', () => modal.classList.add('hidden'));
document.getElementById('btn-save-card').addEventListener('click', () => {
  const q = document.getElementById('new-question').value.trim();
  const a = document.getElementById('new-answer').value.trim();
  if (!q || !a) return alert('Completa al menos la pregunta y el diagnóstico.');

  cards.push({
    id: Date.now(),
    system: document.getElementById('new-system').value,
    modality: document.getElementById('new-modality').value.trim() || 'Imagenología',
    question: q,
    answer: a,
    notes: document.getElementById('new-notes').value.trim(),
    url: document.getElementById('new-url').value.trim(),
    mastered: false
  });
  saveCards();
  modal.classList.add('hidden');
  renderCard();
});

// Quiz
function loadQuiz() {
  const pool = [...cards];
  currentQuizCard = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pool.filter(c => c.id !== currentQuizCard.id).sort(() => 0.5 - Math.random()).slice(0, 3);
  const options = [currentQuizCard, ...distractors].sort(() => 0.5 - Math.random());

  document.getElementById('quiz-system').textContent = currentQuizCard.system;
  document.getElementById('quiz-modality').textContent = currentQuizCard.modality;
  document.getElementById('quiz-question').textContent = currentQuizCard.question;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('btn-next-quiz').classList.add('hidden');

  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';
  options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.textContent = opt.answer;
    b.addEventListener('click', () => handleQuizAnswer(b, opt.id === currentQuizCard.id));
    optContainer.appendChild(b);
  });
}

function handleQuizAnswer(btn, isCorrect) {
  document.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
  quizScore.total += 1;
  if (isCorrect) {
    quizScore.correct += 1;
    btn.classList.add('correct');
    document.getElementById('quiz-feedback').textContent = `¡Correcto! ${currentQuizCard.notes}`;
  } else {
    btn.classList.add('wrong');
    document.getElementById('quiz-feedback').textContent = `Respuesta correcta: ${currentQuizCard.answer}. ${currentQuizCard.notes}`;
  }
  document.getElementById('quiz-score').textContent = `${quizScore.correct} / ${quizScore.total}`;
  document.getElementById('btn-next-quiz').classList.remove('hidden');
}

document.getElementById('btn-next-quiz').addEventListener('click', loadQuiz);

// Explorer
function runSearch(query) {
  const q = (query || document.getElementById('search-input').value).trim();
  const scope = document.getElementById('search-scope').value;
  if (!q) return;

  const rpUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(q)}&scope=${scope}`;
  const container = document.getElementById('explorer-results');
  container.innerHTML = `
    <div class="result-card">
      <div>
        <h4>Búsqueda en Radiopaedia: "${q}"</h4>
        <p class="muted">Abre los resultados oficiales de ${scope} en Radiopaedia.org</p>
      </div>
      <a class="btn primary" href="${rpUrl}" target="_blank" rel="noopener">Abrir en Radiopaedia ↗</a>
    </div>
  `;
}

document.getElementById('btn-search').addEventListener('click', () => runSearch());
document.querySelectorAll('.chip').forEach(ch => {
  ch.addEventListener('click', () => {
    document.getElementById('search-input').value = ch.dataset.q;
    runSearch(ch.dataset.q);
  });
});

// OAuth Status & Exchange
async function refreshStatus() {
  const pill = document.getElementById('api-status-pill');
  const dot = pill.querySelector('.dot');
  const txt = document.getElementById('api-status-text');
  const stateEl = document.getElementById('oauth-state');
  const clientIdEl = document.getElementById('oauth-client-id');

  try {
    const res = await fetch('./api/status');
    if (!res.ok) throw new Error('static_host');
    const data = await res.json();
    clientIdEl.textContent = data.clientId || 'No configurado en entorno';

    if (data.connected) {
      dot.className = 'dot online';
      txt.textContent = 'OAuth conectado';
      stateEl.textContent = 'Conectado (Bearer Token activo)';
      stateEl.style.color = '#22c55e';
    } else {
      dot.className = 'dot offline';
      txt.textContent = 'Servidor local activo';
      stateEl.textContent = 'Servidor listo (sin token OAuth aún)';
      stateEl.style.color = '#f59e0b';
    }
  } catch (e) {
    // Running as static public web app (e.g., GitHub Pages)
    dot.className = 'dot online';
    txt.textContent = 'Modo Web Público';
    clientIdEl.textContent = 'Modo estático (sin servidor OAuth)';
    stateEl.textContent = 'Versión pública web activa (Flashcards, Quiz y Búsqueda habilitados)';
    stateEl.style.color = '#38bdf8';
  }
}

document.getElementById('btn-exchange-code').addEventListener('click', async () => {
  const code = document.getElementById('oauth-code-input').value.trim();
  const log = document.getElementById('oauth-log');
  log.textContent = 'Intercambiando código con Radiopaedia...';
  try {
    const res = await fetch('./api/oauth/exchange', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
    if (!res.ok && res.status === 404) {
      log.textContent = 'Nota: El intercambio OAuth requiere el servidor Node.js (npm start) para proteger el Client Secret. Todas las funciones de estudio funcionan directamente aquí.';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Error de red o modo estático activo.';
  }
});

document.getElementById('btn-refresh-token').addEventListener('click', async () => {
  const log = document.getElementById('oauth-log');
  log.textContent = 'Refrescando token...';
  try {
    const res = await fetch('./api/oauth/refresh', { method: 'POST' });
    if (!res.ok && res.status === 404) {
      log.textContent = 'Nota: Disponible al ejecutar con servidor Node.js (npm start).';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Modo estático activo.';
  }
});

// Init
updateStats();
renderCard();
loadQuiz();
refreshStatus();
