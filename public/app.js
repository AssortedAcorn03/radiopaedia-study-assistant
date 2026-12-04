const DEFAULT_CARDS = [
  {
    id: 1,
    system: 'Torax',
    modality: 'RX de Tórax',
    question: 'Paciente joven con dolor torácico súbito y disnea. Ausencia de marcas vasculares periféricas y línea pleural visceral visible.',
    answer: 'Neumotórax',
    notes: 'Buscar desplazamiento mediastínico contralateral si es a tensión (emergencia médica).',
    enQuery: 'pneumothorax',
    url: 'https://radiopaedia.org/articles/pneumothorax',
    mastered: false,
    fromNotes: false
  },
  {
    id: 2,
    system: 'Neuro',
    modality: 'TC de Cráneo sin contraste',
    question: 'Colección extraaxial hiperdensa en forma de semiluna (cóncava) que cruza las líneas de sutura.',
    answer: 'Hematoma subdural agudo',
    notes: 'A diferencia del epidural (biconvexo/lenticular que no cruza suturas), el subdural cruza suturas pero respeta la hoz y el tentorio.',
    enQuery: 'subdural haemorrhage',
    url: 'https://radiopaedia.org/articles/subdural-haemorrhage',
    mastered: false,
    fromNotes: false
  },
  {
    id: 3,
    system: 'Torax',
    modality: 'Angio-TC Pulmonar',
    question: 'Defecto de llenado intraluminal central ("signo del polo de menta" en corte axial) en arteria pulmonar.',
    answer: 'Tromboembolismo pulmonar (TEP)',
    notes: 'Evaluar también dilatación del ventrículo derecho (ratio VD/VI > 1.0) como signo de sobrecarga.',
    enQuery: 'pulmonary embolism',
    url: 'https://radiopaedia.org/articles/pulmonary-embolism',
    mastered: false,
    fromNotes: false
  },
  {
    id: 4,
    system: 'Abdomen',
    modality: 'TC de Abdomen y Pelvis',
    question: 'Estructura tubular ciega en fosa ilíaca derecha > 6 mm, pared engrosada con realce y estriación de la grasa periapendicular.',
    answer: 'Apendicitis aguda',
    notes: 'La presencia de un apendicolito aumenta la probabilidad de perforación.',
    enQuery: 'appendicitis',
    url: 'https://radiopaedia.org/articles/appendicitis',
    mastered: false,
    fromNotes: false
  },
  {
    id: 5,
    system: 'Torax',
    modality: 'Angio-TC de Aorta',
    question: 'Flap intimal que separa una luz verdadera de una luz falsa desde la aorta ascendente.',
    answer: 'Disección aórtica Stanford tipo A',
    notes: 'Tipo A involucra aorta ascendente (quirúrgico urgente); Tipo B solo descendente.',
    enQuery: 'aortic dissection',
    url: 'https://radiopaedia.org/articles/aortic-dissection',
    mastered: false,
    fromNotes: false
  },
  {
    id: 6,
    system: 'Musculoesqueletico',
    modality: 'RX de Muñeca',
    question: 'Fractura de radio distal con angulación dorsal del fragmento distal ("deformidad en dorso de tenedor").',
    answer: 'Fractura de Colles',
    notes: 'Mecanismo típico: caída con mano en extensión (FOOSH).',
    enQuery: 'colles fracture',
    url: 'https://radiopaedia.org/articles/colles-fracture',
    mastered: false,
    fromNotes: false
  }
];

const SAMPLE_NOTES = `Apuntes de Radiología Clínica

Colecistitis aguda: Inflamación aguda de la vesícula biliar. En ultrasonido (ecografía) se observa litiasis impactada en el cuello vesicular, engrosamiento parietal > 3 mm, líquido pericolecístico y signo de Murphy ecográfico positivo.

Hematoma epidural: Colección extraaxial hiperdensa de morfología biconvexa o lenticular en TC de cráneo sin contraste. No cruza líneas de sutura craneales pero puede cruzar la línea media. Asociado frecuentemente a fractura temporal y lesión de la arteria meníngea media.

Glioblastoma
- Tumor astrocítico primario más maligno y frecuente en adultos (OMS grado 4).
- En RM cerebral muestra masa heterogénea con realce en anillo grueso e irregular, necrosis central y abundante edema vasogénico perilesional.
- Puede cruzar el cuerpo calloso dando aspecto en alas de mariposa.

Vólvulo de sigmoides: Torsión del colon sigmoides sobre su mesenterio. En radiografía simple de abdomen muestra dilatación colónica marcada en grano de café que emerge desde la pelvis y ausencia de gas rectal.

Edema agudo de pulmón: En RX de tórax presenta cardiomegalia, redistribución vascular apical (cefalización de flujo), líneas B de Kerley y opacidades alveolares perihiliares bilaterales en alas de mariposa.

Osteosarcoma: Tumor óseo maligno primario frecuente en metáfisis de huesos largos (fémur distal, tibia proximal) en adolescentes. En radiografía muestra lesión mixta lítica-esclerótica, reacción perióstica en sol naciente y triángulo de Codman.`;

// Diccionario médico Español -> Inglés para búsqueda exacta en Radiopaedia
const MEDICAL_ES_TO_EN = {
  'neumotorax': 'pneumothorax',
  'neumotorax a tension': 'tension pneumothorax',
  'derrame pleural': 'pleural effusion',
  'tromboembolismo pulmonar': 'pulmonary embolism',
  'tep': 'pulmonary embolism',
  'edema agudo de pulmon': 'pulmonary oedema',
  'edema pulmonar': 'pulmonary oedema',
  'neumonia': 'pneumonia',
  'neumonia lobar': 'lobar pneumonia',
  'atelectasia': 'atelectasis',
  'diseccion aortica': 'aortic dissection',
  'aneurisma de aorta': 'aortic aneurysm',
  'aneurisma aortico': 'aortic aneurysm',
  'tuberculosis pulmonar': 'pulmonary tuberculosis',
  'cancer de pulmon': 'lung cancer',
  'hematoma subdural': 'subdural haemorrhage',
  'hematoma subdural agudo': 'acute subdural haemorrhage',
  'hematoma epidural': 'extradural haemorrhage',
  'hemorragia subaracnoidea': 'subarachnoid haemorrhage',
  'hsa': 'subarachnoid haemorrhage',
  'accidente cerebrovascular isquemico': 'ischaemic stroke',
  'acv isquemico': 'ischaemic stroke',
  'evc isquemico': 'ischaemic stroke',
  'infarto cerebral': 'ischaemic stroke',
  'glioblastoma': 'glioblastoma',
  'meningioma': 'meningioma',
  'esclerosis multiple': 'multiple sclerosis',
  'hidrocefalia': 'hydrocephalus',
  'neurocisticercosis': 'neurocysticercosis',
  'absceso cerebral': 'cerebral abscess',
  'apendicitis': 'appendicitis',
  'apendicitis aguda': 'acute appendicitis',
  'colecistitis': 'cholecystitis',
  'colecistitis aguda': 'acute cholecystitis',
  'colelitiasis': 'cholelithiasis',
  'coledocolitiasis': 'choledocholithiasis',
  'pancreatitis': 'pancreatitis',
  'pancreatitis aguda': 'acute pancreatitis',
  'pancreatitis cronica': 'chronic pancreatitis',
  'obstruccion intestinal': 'bowel obstruction',
  'oclusion intestinal': 'bowel obstruction',
  'volvulo de sigmoides': 'sigmoid volvulus',
  'volvulo sigmoideo': 'sigmoid volvulus',
  'volvulo cecal': 'caecal volvulus',
  'diverticulitis': 'diverticulitis',
  'diverticulitis aguda': 'acute diverticulitis',
  'intususcepcion': 'intussusception',
  'invaginacion intestinal': 'intussusception',
  'cirrosis hepatica': 'cirrhosis',
  'carcinoma hepatocelular': 'hepatocellular carcinoma',
  'absceso hepatico': 'hepatic abscess',
  'esteatosis hepatica': 'hepatic steatosis',
  'litiasis renal': 'urolithiasis',
  'nefrolitiasis': 'urolithiasis',
  'hidronefrosis': 'hydronephrosis',
  'pielonefritis': 'pyelonephritis',
  'torsion testicular': 'testicular torsion',
  'torsion ovarica': 'ovarian torsion',
  'embarazo ectopico': 'ectopic pregnancy',
  'fractura de colles': 'colles fracture',
  'fractura de smith': 'smith fracture',
  'fractura de escafoides': 'scaphoid fracture',
  'fractura de cadera': 'hip fracture',
  'fractura de femur': 'femoral fracture',
  'osteosarcoma': 'osteosarcoma',
  'sarcoma de ewing': 'ewing sarcoma',
  'condrosarcoma': 'chondrosarcoma',
  'osteomielitis': 'osteomyelitis',
  'artrosis': 'osteoarthritis',
  'osteartritis': 'osteoarthritis',
  'artritis reumatoide': 'rheumatoid arthritis',
  'espondilolistesis': 'spondylolisthesis',
  'hernia discal': 'disc herniation',
  'necrosis avascular': 'avascular necrosis',
  'signo de la silueta': 'silhouette sign',
  'signo del grano de cafe': 'coffee bean sign',
  'signo de rigler': 'rigler sign',
  'neumoperitoneo': 'pneumoperitoneum',
  'broncograma aereo': 'air bronchogram',
  'triangulo de codman': 'codman triangle'
};

const WORD_MAP_ES_EN = {
  'fractura': 'fracture',
  'luxacion': 'dislocation',
  'esguince': 'sprain',
  'quiste': 'cyst',
  'tumor': 'tumour',
  'masa': 'mass',
  'absceso': 'abscess',
  'estenosis': 'stenosis',
  'trombosis': 'thrombosis',
  'embolia': 'embolism',
  'infarto': 'infarction',
  'hemorragia': 'haemorrhage',
  'hematoma': 'haematoma',
  'aneurisma': 'aneurysm',
  'diseccion': 'dissection',
  'hernia': 'hernia',
  'rotura': 'rupture',
  'desgarro': 'tear',
  ' síndrome': ' syndrome',
  'sindrome': 'syndrome',
  'enfermedad': 'disease',
  'signo': 'sign',
  'agudo': 'acute',
  'aguda': 'acute',
  'cronico': 'chronic',
  'cronica': 'chronic',
  'pulmonar': 'pulmonary',
  'pleural': 'pleural',
  'cerebral': 'cerebral',
  'hepatico': 'hepatic',
  'hepatica': 'hepatic',
  'renal': 'renal',
  'esplenico': 'splenic',
  'biliar': 'biliary',
  'vesicular': 'gallbladder',
  'intestinal': 'bowel',
  'aortico': 'aortic',
  'aortica': 'aortic',
  'oseo': 'bone',
  'osea': 'bone',
  'radio': 'radius',
  'cubito': 'ulna',
  'humero': 'humerus',
  'femur': 'femur',
  'tibia': 'tibia',
  'perone': 'fibula',
  'clavicula': 'clavicle',
  'columna': 'spine',
  'cervical': 'cervical',
  'lumbar': 'lumbar',
  'toracico': 'thoracic',
  'toracica': 'thoracic',
  'craneo': 'skull',
  'rodilla': 'knee',
  'hombro': 'shoulder',
  'cadera': 'hip',
  'muneca': 'wrist',
  'tobillo': 'ankle'
};

const STOPWORDS_MODIFIERS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'en', 'con', 'por', 'para', 'tipo', 'stanford']);

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function translateToRadiopaediaQuery(term) {
  const norm = normalizeText(term)
    .replace(/\b(stanford\s+tipo\s+[ab]|oms\s+grado\s+\d+)\b/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim();

  if (MEDICAL_ES_TO_EN[norm]) return MEDICAL_ES_TO_EN[norm];

  // Buscar coincidencia parcial en el diccionario
  for (const [es, en] of Object.entries(MEDICAL_ES_TO_EN)) {
    if (norm.includes(es) && es.length >= 6) return en;
  }

  // Traducción morfológica palabra por palabra
  const tokens = norm.split(' ').filter(w => w && !STOPWORDS_MODIFIERS.has(w));
  if (!tokens.length) return term.trim();

  const translated = tokens.map(w => {
    if (WORD_MAP_ES_EN[w]) return WORD_MAP_ES_EN[w];
    if (w.endsWith('itis') || w.endsWith('oma') || w.endsWith('osis')) return w;
    if (w.endsWith('ia')) return w.slice(0, -2) + 'y';
    return w;
  });

  // En inglés médico los adjetivos como acute/chronic suelen ir al inicio
  const adjectives = ['acute', 'chronic', 'pulmonary', 'cerebral', 'hepatic', 'renal', 'biliary', 'splenic', 'aortic'];
  const adjPart = translated.filter(t => adjectives.includes(t));
  const nounPart = translated.filter(t => !adjectives.includes(t));
  return [...adjPart, ...nounPart].join(' ');
}

function toRadiopaediaSlug(enQuery) {
  return enQuery.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function detectSystemAndModality(text) {
  const norm = normalizeText(text);

  let system = 'Torax';
  const scores = {
    Torax: ['torax', 'pulmon', 'pleura', 'neumotorax', 'mediastino', 'aorta', 'bronqu', 'alveol', 'cardiomegalia', 'kerley', 'tep'],
    Neuro: ['craneo', 'cerebr', 'neuro', 'subdural', 'epidural', 'subaracnoid', 'mening', 'glial', 'glioblastoma', 'ventricul', 'cuerpo calloso', 'isquemico', 'encéfalo', 'encefalo'],
    Abdomen: ['abdomen', 'abdominal', 'vesicula', 'biliar', 'colecist', 'apendic', 'higado', 'hepat', 'pancrea', 'intestin', 'colon', 'sigmoid', 'volvulo', 'renal', 'rinon', 'peritoneo', 'murphy'],
    Musculoesqueletico: ['hueso', 'oseo', 'fractura', 'metafisis', 'epifisis', 'diafisis', 'femur', 'tibia', 'radio', 'escafoides', 'articulacion', 'periost', 'codman', 'osteosarcoma', 'columna', 'menisco', 'ligamento']
  };

  let bestScore = 0;
  for (const [sys, kws] of Object.entries(scores)) {
    const sc = kws.reduce((acc, kw) => acc + (norm.includes(kw) ? 1 : 0), 0);
    if (sc > bestScore) {
      bestScore = sc;
      system = sys;
    }
  }

  let modality = 'Imagenología';
  let rpModality = '';
  if (/\b(angio-?tc|angiotac)\b/.test(norm)) { modality = 'Angio-TC'; rpModality = 'CT'; }
  else if (/\b(tc|tac|tomografia)\b/.test(norm)) { modality = 'TC'; rpModality = 'CT'; }
  else if (/\b(rm|rmn|resonancia)\b/.test(norm)) { modality = 'RM'; rpModality = 'MRI'; }
  else if (/\b(ecografia|ultrasonido|usg|eco|doppler)\b/.test(norm)) { modality = 'Ultrasonido'; rpModality = 'US'; }
  else if (/\b(rx|radiografia|rayos x|placa simple)\b/.test(norm)) { modality = 'Radiografía (RX)'; rpModality = 'XR'; }

  return { system, modality, rpModality };
}

function maskAnswerInQuestion(text, answer) {
  const cleanAns = answer.replace(/\([^)]*\)/g, '').trim();
  if (!cleanAns || cleanAns.length < 3) return text;
  const escaped = cleanAns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escaped, 'gi');
  let masked = text.replace(regex, '[...]');

  // También enmascarar sin acentos si aplica
  const firstWord = cleanAns.split(/\s+/)[0];
  if (firstWord.length >= 6) {
    const rootRegex = new RegExp(firstWord.slice(0, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'gi');
    masked = masked.replace(rootRegex, '[...]');
  }
  return masked;
}

// Analizador inteligente de apuntes -> Tarjetas + Temas de Radiopaedia
function parseNotesToStudyMaterial(rawText) {
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(l => l.trim());

  const generatedCards = [];
  const topicMap = new Map();

  function registerTopic(label, contextText) {
    const cleanLabel = label.replace(/^[-•*\d.)\s#]+/, '').replace(/[*_]/g, '').trim();
    if (cleanLabel.length < 3 || cleanLabel.length > 75) return;
    const key = normalizeText(cleanLabel);
    if (!key || topicMap.has(key)) return;
    const enQuery = translateToRadiopaediaQuery(cleanLabel);
    const { system, modality, rpModality } = detectSystemAndModality(cleanLabel + ' ' + contextText);
    topicMap.set(key, {
      title: cleanLabel,
      enQuery,
      slug: toRadiopaediaSlug(enQuery),
      system,
      modality,
      rpModality
    });
  }

  function addCard(concept, description) {
    const cleanConcept = concept.replace(/^[-•*\d.)\s#]+/, '').replace(/[*_`]/g, '').trim();
    const cleanDesc = description.replace(/\s+/g, ' ').trim();
    if (cleanConcept.length < 3 || cleanConcept.length > 80 || cleanDesc.length < 18) return;

    // Evitar encabezados genéricos como "Introducción" o "Apuntes"
    if (/^(introduccion|apuntes|resumen|conclusion|bibliografia|definicion|clinica|tratamiento|diagnostico|hallazgos)$/i.test(normalizeText(cleanConcept))) {
      return;
    }

    const { system, modality, rpModality } = detectSystemAndModality(cleanConcept + ' ' + cleanDesc);
    const enQuery = translateToRadiopaediaQuery(cleanConcept);
    const masked = maskAnswerInQuestion(cleanDesc, cleanConcept);

    generatedCards.push({
      id: Date.now() + Math.floor(Math.random() * 100000) + generatedCards.length,
      system,
      modality,
      rpModality,
      question: `Según tus apuntes, ¿qué diagnóstico o concepto presenta estos hallazgos?\n"${masked}"`,
      answer: cleanConcept,
      notes: cleanDesc,
      enQuery,
      url: `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles`,
      casesUrl: `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=cases${rpModality ? `&modality=${rpModality}` : ''}`,
      mastered: false,
      fromNotes: true
    });

    registerTopic(cleanConcept, cleanDesc);
  }

  // Pasada 1: Bloques estructurados (Concepto: Definición  O  Título + Viñetas)
  let currentHeading = null;
  let headingBullets = [];

  function flushHeadingBlock() {
    if (currentHeading && headingBullets.length > 0) {
      addCard(currentHeading, headingBullets.join(' '));
    }
    currentHeading = null;
    headingBullets = [];
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) {
      flushHeadingBlock();
      continue;
    }

    const isBullet = /^[-•*]\s+/.test(line) || /^\d+[.)]\s+/.test(line);

    // Patrón "Concepto: descripción" o "Concepto - descripción" (no viñeta simple)
    const kvMatch = !line.startsWith('-') && line.match(/^([^*:–—-]{3,70}?)\s*(?::|\s+[-–—]\s+)\s*(.{20,})$/);
    if (kvMatch) {
      flushHeadingBlock();
      addCard(kvMatch[1], kvMatch[2]);
      continue;
    }

    // Si estamos dentro de un encabezado y viene una viñeta o párrafo descriptivo
    if (currentHeading && (isBullet || line.length > 45)) {
      headingBullets.push(line.replace(/^[-•*]\s+/, ''));
      continue;
    }

    // Posible título / subtema (línea corta sin punto final)
    const cleanCandidate = line.replace(/^#+\s*/, '').replace(/[*_]/g, '').trim();
    if (!isBullet && cleanCandidate.length >= 3 && cleanCandidate.length <= 65 && !cleanCandidate.endsWith('.')) {
      flushHeadingBlock();
      currentHeading = cleanCandidate;
      continue;
    }

    flushHeadingBlock();
  }
  flushHeadingBlock();

  // Pasada 2: Detectar términos médicos conocidos mencionados en el texto libre
  const normFull = normalizeText(rawText);
  for (const [esTerm, enTerm] of Object.entries(MEDICAL_ES_TO_EN)) {
    if (esTerm.length >= 5 && normFull.includes(esTerm)) {
      const displayTitle = esTerm.charAt(0).toUpperCase() + esTerm.slice(1);
      if (!topicMap.has(esTerm)) {
        const { system, modality, rpModality } = detectSystemAndModality(esTerm);
        topicMap.set(esTerm, {
          title: displayTitle,
          enQuery: enTerm,
          slug: toRadiopaediaSlug(enTerm),
          system,
          modality,
          rpModality
        });
      }
    }
  }

  // Pasada 3: Si el usuario subió párrafos corridos sin dos puntos ni viñetas, extraer oraciones clave
  if (generatedCards.length === 0) {
    const sentences = rawText
      .replace(/\s+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .filter(s => s.length >= 35 && s.length <= 320);

    for (const sent of sentences) {
      const normSent = normalizeText(sent);
      let matchedConcept = null;
      for (const esTerm of Object.keys(MEDICAL_ES_TO_EN)) {
        if (esTerm.length >= 5 && normSent.includes(esTerm)) {
          matchedConcept = esTerm.charAt(0).toUpperCase() + esTerm.slice(1);
          break;
        }
      }
      if (!matchedConcept) {
        const defPattern = sent.match(/^(?:El|La|Los|Las|Un|Una)?\s*([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,3})\s+(?:es|se define como|se caracteriza por|presenta|muestra|consiste en)\s+(.{20,})/i);
        if (defPattern) {
          addCard(defPattern[1], sent);
          continue;
        }
      } else {
        addCard(matchedConcept, sent);
      }
      if (generatedCards.length >= 15) break;
    }
  }

  return {
    cards: generatedCards,
    topics: Array.from(topicMap.values())
  };
}

// Estado global
let cards = JSON.parse(localStorage.getItem('rp_cards') || 'null') || DEFAULT_CARDS;
let savedTopics = JSON.parse(localStorage.getItem('rp_notes_topics') || '[]');
let pendingGeneratedCards = [];
let currentIdx = 0;
let quizScore = { correct: 0, total: 0 };
let currentQuizCard = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add('hidden'), 3200);
}

function saveCards() {
  localStorage.setItem('rp_cards', JSON.stringify(cards));
  updateStats();
}

function updateStats() {
  document.getElementById('stat-total').textContent = cards.length;
  document.getElementById('stat-mastered').textContent = cards.filter(c => c.mastered).length;
  const hasNotesCards = cards.some(c => c.fromNotes);
  document.getElementById('btn-clear-notes-cards').classList.toggle('hidden', !hasNotesCards);
}

function switchTab(tabName) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabName}`));
}

// Navegación
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ==================== FLASHCARDS ====================
function getFilteredCards() {
  const sys = document.getElementById('filter-system').value;
  if (sys === 'all') return cards;
  if (sys === 'notes') return cards.filter(c => c.fromNotes);
  return cards.filter(c => c.system === sys);
}

function renderCard() {
  const list = getFilteredCards();
  const fc = document.getElementById('flashcard');
  const counter = document.getElementById('card-counter');
  fc.classList.remove('flipped');

  if (!list.length) {
    counter.textContent = '0 tarjetas en este filtro';
    document.getElementById('card-system').textContent = 'Vacío';
    document.getElementById('card-modality').textContent = '-';
    document.getElementById('card-notes-badge').classList.add('hidden');
    document.getElementById('card-question').textContent = 'No hay tarjetas aquí todavía. Ve a "Subir Apuntes" para generar preguntas automáticamente desde tus archivos.';
    document.getElementById('card-answer').textContent = '-';
    document.getElementById('card-notes').textContent = '';
    return;
  }

  if (currentIdx >= list.length) currentIdx = 0;
  const c = list[currentIdx];
  counter.textContent = `Tarjeta ${currentIdx + 1} de ${list.length}`;
  document.getElementById('card-system').textContent = c.system;
  document.getElementById('card-modality').textContent = c.modality;
  document.getElementById('card-notes-badge').classList.toggle('hidden', !c.fromNotes);
  document.getElementById('card-question').textContent = c.question;
  document.getElementById('card-answer').textContent = c.answer;
  document.getElementById('card-notes').textContent = c.notes || '';

  const qEn = c.enQuery || translateToRadiopaediaQuery(c.answer);
  document.getElementById('card-link').href = c.url || `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=articles`;
  document.getElementById('card-cases-link').href = c.casesUrl || `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=cases`;
}

document.getElementById('flashcard').addEventListener('click', (e) => {
  if (e.target.tagName === 'A') return;
  document.getElementById('flashcard').classList.toggle('flipped');
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && document.getElementById('tab-flashcards').classList.contains('active') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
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

// ==================== SUBIR APUNTES (PDF / DOCX / TXT) ====================
const dropzone = document.getElementById('upload-dropzone');
const fileInput = document.getElementById('notes-file-input');
const notesTextarea = document.getElementById('notes-textarea');
const fileStatus = document.getElementById('file-upload-status');

function updateCharCount() {
  document.getElementById('notes-char-count').textContent = `${notesTextarea.value.length} caracteres`;
}
notesTextarea.addEventListener('input', updateCharCount);

dropzone.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  if (e.dataTransfer.files.length) handleUploadedFile(e.dataTransfer.files[0]);
});
fileInput.addEventListener('change', () => {
  if (fileInput.files.length) handleUploadedFile(fileInput.files[0]);
});

async function extractPdfText(file) {
  if (!window.pdfjsLib) throw new Error('Cargando lector de PDF, intenta de nuevo en un segundo.');
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join(' ') + '\n\n';
  }
  return fullText;
}

async function extractDocxText(file) {
  if (!window.mammoth) throw new Error('Cargando lector de Word (.docx), intenta de nuevo en un segundo.');
  const arrayBuffer = await file.arrayBuffer();
  const result = await window.mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

async function handleUploadedFile(file) {
  fileStatus.textContent = `Leyendo ${file.name}...`;
  try {
    const ext = file.name.split('.').pop().toLowerCase();
    let extracted = '';
    if (ext === 'pdf') {
      extracted = await extractPdfText(file);
    } else if (ext === 'docx') {
      extracted = await extractDocxText(file);
    } else {
      extracted = await file.text();
    }
    notesTextarea.value = extracted.trim();
    updateCharCount();
    fileStatus.textContent = `✅ ${file.name} cargado`;
    processNotesNow();
  } catch (err) {
    fileStatus.textContent = `⚠️ Error al leer archivo`;
    showToast(err.message || 'No se pudo leer el archivo.');
  }
}

document.getElementById('btn-sample-notes').addEventListener('click', () => {
  notesTextarea.value = SAMPLE_NOTES;
  fileStatus.textContent = '📄 Apuntes de ejemplo cargados';
  updateCharCount();
  processNotesNow();
});

document.getElementById('btn-clear-textarea').addEventListener('click', () => {
  notesTextarea.value = '';
  fileStatus.textContent = 'Ningún archivo seleccionado';
  updateCharCount();
  document.getElementById('notes-results-area').classList.add('hidden');
});

document.getElementById('btn-clear-notes-cards').addEventListener('click', () => {
  cards = cards.filter(c => !c.fromNotes);
  saveCards();
  currentIdx = 0;
  renderCard();
  loadQuiz();
  showToast('Tarjetas de apuntes eliminadas.');
});

function renderNotesTopicsInExplorer() {
  const bar = document.getElementById('notes-topics-bar');
  const wrap = document.getElementById('notes-Topic-chips');
  if (!savedTopics.length) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'flex';
  wrap.innerHTML = '';
  savedTopics.slice(0, 12).forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'chip notes-chip';
    btn.textContent = t.title;
    btn.addEventListener('click', () => {
      document.getElementById('search-input').value = t.title;
      runSearch(t.title);
    });
    wrap.appendChild(btn);
  });
}

function renderGeneratedPreview(topics, genCards) {
  const resultsArea = document.getElementById('notes-results-area');
  resultsArea.classList.remove('hidden');

  // Render Radiopaedia topics
  const topicsContainer = document.getElementById('notes-rp-topics');
  topicsContainer.innerHTML = '';
  if (!topics.length) {
    topicsContainer.innerHTML = `<div class="muted small">No se detectaron patologías específicas para buscar en Radiopaedia. Prueba formato "Patología: hallazgos".</div>`;
  } else {
    topics.forEach(t => {
      const modParam = t.rpModality ? `&modality=${t.rpModality}` : '';
      const casesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(t.enQuery)}&scope=cases${modParam}`;
      const articlesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(t.enQuery)}&scope=articles`;
      const directUrl = `https://radiopaedia.org/articles/${t.slug}`;

      const div = document.createElement('div');
      div.className = 'rp-topic-card';
      div.innerHTML = `
        <div class="rp-topic-header">
          <div>
            <h4>${t.title}</h4>
            <span class="rp-en-term">Radiopaedia: <em>${t.enQuery}</em></span>
          </div>
          <span class="badge">${t.system}</span>
        </div>
        <div class="rp-topic-links">
          <a class="btn primary sm" href="${casesUrl}" target="_blank" rel="noopener">🩻 Ver Casos</a>
          <a class="btn secondary sm" href="${articlesUrl}" target="_blank" rel="noopener">📘 Artículos</a>
          <a class="btn secondary sm" href="${directUrl}" target="_blank" rel="noopener" title="Abrir artículo directo">⚡ Directo ↗</a>
        </div>
      `;
      topicsContainer.appendChild(div);
    });
  }

  // Render Generated Questions
  const listEl = document.getElementById('generated-cards-list');
  document.getElementById('gen-count').textContent = genCards.length;
  listEl.innerHTML = '';

  if (!genCards.length) {
    listEl.innerHTML = `<div class="empty-state">Escribe tus apuntes usando títulos con viñetas o el formato <strong>Patología: hallazgos clave</strong> para generar más preguntas.</div>`;
    return;
  }

  genCards.forEach((c, idx) => {
    const item = document.createElement('div');
    item.className = 'gen-card-item';
    item.innerHTML = `
      <div class="gen-card-body">
        <div class="card-meta" style="margin-bottom:4px;">
          <span class="badge">${c.system}</span>
          <span class="badge modality">${c.modality}</span>
        </div>
        <div class="gen-card-q">${c.question}</div>
        <div class="gen-card-a">✓ Respuesta: ${c.answer}</div>
      </div>
      <button class="btn danger-outline sm" data-remove="${idx}" title="Descartar esta pregunta">✕</button>
    `;
    item.querySelector('[data-remove]').addEventListener('click', () => {
      pendingGeneratedCards.splice(idx, 1);
      renderGeneratedPreview(topics, pendingGeneratedCards);
    });
    listEl.appendChild(item);
  });
}

function processNotesNow() {
  const raw = notesTextarea.value.trim();
  if (!raw) {
    showToast('Primero sube un archivo o pega tus apuntes.');
    return;
  }
  const { cards: genCards, topics } = parseNotesToStudyMaterial(raw);
  pendingGeneratedCards = genCards;
  if (topics.length) {
    savedTopics = topics;
    localStorage.setItem('rp_notes_topics', JSON.stringify(savedTopics));
    renderNotesTopicsInExplorer();
  }
  renderGeneratedPreview(topics, pendingGeneratedCards);
  showToast(`Se generaron ${genCards.length} preguntas y ${topics.length} búsquedas en Radiopaedia.`);
}

document.getElementById('btn-process-notes').addEventListener('click', processNotesNow);

function savePendingCardsToDeck() {
  if (!pendingGeneratedCards.length) {
    showToast('No hay preguntas pendientes para guardar.');
    return false;
  }
  // Evitar duplicados exactos por respuesta + pregunta
  const existingKeys = new Set(cards.map(c => normalizeText(c.answer + '|' + c.question)));
  let added = 0;
  pendingGeneratedCards.forEach(c => {
    const k = normalizeText(c.answer + '|' + c.question);
    if (!existingKeys.has(k)) {
      cards.push({ ...c });
      existingKeys.add(k);
      added++;
    }
  });
  saveCards();
  renderCard();
  showToast(added > 0 ? `✅ ${added} tarjetas guardadas en tu mazo.` : 'Estas tarjetas ya estaban guardadas en tu mazo.');
  return true;
}

document.getElementById('btn-save-generated').addEventListener('click', () => {
  if (savePendingCardsToDeck()) {
    document.getElementById('filter-system').value = 'notes';
    currentIdx = 0;
    renderCard();
    switchTab('flashcards');
  }
});

document.getElementById('btn-quiz-from-notes').addEventListener('click', () => {
  savePendingCardsToDeck();
  const notesCount = cards.filter(c => c.fromNotes).length;
  if (!notesCount) {
    showToast('Genera al menos una pregunta de tus apuntes primero.');
    return;
  }
  document.getElementById('quiz-source-filter').value = 'notes';
  quizScore = { correct: 0, total: 0 };
  document.getElementById('quiz-score').textContent = '0 / 0';
  loadQuiz();
  switchTab('quiz');
});

// ==================== MODAL NUEVA TARJETA MANUAL ====================
const modal = document.getElementById('card-modal');
document.getElementById('btn-new-card').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('btn-cancel-card').addEventListener('click', () => modal.classList.add('hidden'));
document.getElementById('btn-save-card').addEventListener('click', () => {
  const q = document.getElementById('new-question').value.trim();
  const a = document.getElementById('new-answer').value.trim();
  if (!q || !a) return showToast('Completa al menos la pregunta y el diagnóstico.');

  const enQuery = translateToRadiopaediaQuery(a);
  cards.push({
    id: Date.now(),
    system: document.getElementById('new-system').value,
    modality: document.getElementById('new-modality').value.trim() || 'Imagenología',
    question: q,
    answer: a,
    notes: document.getElementById('new-notes').value.trim(),
    enQuery,
    url: document.getElementById('new-url').value.trim() || `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles`,
    mastered: false,
    fromNotes: true
  });
  saveCards();
  modal.classList.add('hidden');
  renderCard();
  showToast('Tarjeta guardada.');
});

// ==================== QUIZ ====================
function getQuizPool() {
  const filter = document.getElementById('quiz-source-filter').value;
  if (filter === 'all') return cards;
  if (filter === 'notes') return cards.filter(c => c.fromNotes);
  return cards.filter(c => c.system === filter);
}

function loadQuiz() {
  const pool = getQuizPool();
  const optContainer = document.getElementById('quiz-options');
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-rp-links').classList.add('hidden');
  document.getElementById('btn-next-quiz').classList.add('hidden');

  if (!pool.length) {
    document.getElementById('quiz-system').textContent = 'Sin tarjetas';
    document.getElementById('quiz-modality').textContent = '-';
    document.getElementById('quiz-notes-badge').classList.add('hidden');
    document.getElementById('quiz-question').textContent = 'No hay preguntas en este filtro aún. Sube tus apuntes en la pestaña "📄 Subir Apuntes" para generar preguntas.';
    optContainer.innerHTML = '';
    return;
  }

  currentQuizCard = pool[Math.floor(Math.random() * pool.length)];

  // Tomar distractores primero del mismo filtro, y si hay pocas tarjetas complementar con el resto del mazo
  const sameFilterDistractors = pool.filter(c => normalizeText(c.answer) !== normalizeText(currentQuizCard.answer));
  const fallbackDistractors = cards.filter(c => normalizeText(c.answer) !== normalizeText(currentQuizCard.answer) && !sameFilterDistractors.includes(c));
  const combinedDistractors = [...sameFilterDistractors.sort(() => 0.5 - Math.random()), ...fallbackDistractors.sort(() => 0.5 - Math.random())];

  const uniqueOptions = [currentQuizCard];
  const seenAnswers = new Set([normalizeText(currentQuizCard.answer)]);
  for (const d of combinedDistractors) {
    const normA = normalizeText(d.answer);
    if (!seenAnswers.has(normA)) {
      uniqueOptions.push(d);
      seenAnswers.add(normA);
    }
    if (uniqueOptions.length >= 4) break;
  }

  const shuffled = uniqueOptions.sort(() => 0.5 - Math.random());

  document.getElementById('quiz-system').textContent = currentQuizCard.system;
  document.getElementById('quiz-modality').textContent = currentQuizCard.modality;
  document.getElementById('quiz-notes-badge').classList.toggle('hidden', !currentQuizCard.fromNotes);
  document.getElementById('quiz-question').textContent = currentQuizCard.question;

  optContainer.innerHTML = '';
  shuffled.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.textContent = opt.answer;
    b.addEventListener('click', () => handleQuizAnswer(b, opt.id === currentQuizCard.id));
    optContainer.appendChild(b);
  });
}

function handleQuizAnswer(btn, isCorrect) {
  document.querySelectorAll('.quiz-opt').forEach(b => {
    b.disabled = true;
    if (b.textContent === currentQuizCard.answer) b.classList.add('correct');
  });
  quizScore.total += 1;
  if (isCorrect) {
    quizScore.correct += 1;
    btn.classList.add('correct');
    document.getElementById('quiz-feedback').textContent = `✅ ¡Correcto! ${currentQuizCard.notes || ''}`;
  } else {
    btn.classList.add('wrong');
    document.getElementById('quiz-feedback').textContent = `❌ Respuesta correcta: ${currentQuizCard.answer}. ${currentQuizCard.notes || ''}`;
  }
  document.getElementById('quiz-score').textContent = `${quizScore.correct} / ${quizScore.total}`;

  const qEn = currentQuizCard.enQuery || translateToRadiopaediaQuery(currentQuizCard.answer);
  document.getElementById('quiz-article-link').href = `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=articles`;
  document.getElementById('quiz-cases-link').href = `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=cases`;
  document.getElementById('quiz-rp-links').classList.remove('hidden');
  document.getElementById('btn-next-quiz').classList.remove('hidden');
}

document.getElementById('btn-next-quiz').addEventListener('click', loadQuiz);
document.getElementById('quiz-source-filter').addEventListener('change', loadQuiz);

// ==================== EXPLORADOR RADIOPAEDIA ====================
function runSearch(query) {
  const rawQ = (query || document.getElementById('search-input').value).trim();
  if (!rawQ) return;

  const enQuery = translateToRadiopaediaQuery(rawQ);
  const slug = toRadiopaediaSlug(enQuery);
  const modality = document.getElementById('search-modality').value;
  const scope = document.getElementById('search-scope').value;
  const modParam = modality ? `&modality=${modality}` : '';

  const casesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=cases${modParam}`;
  const articlesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles${modParam}`;
  const allUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}${scope !== 'all' ? `&scope=${scope}` : ''}${modParam}`;
  const directArticleUrl = `https://radiopaedia.org/articles/${slug}`;

  const container = document.getElementById('explorer-results');
  container.innerHTML = `
    <div class="result-card">
      <div>
        <h4>🔎 "${rawQ}" ${normalizeText(rawQ) !== normalizeText(enQuery) ? `<span class="muted small">→ traducido a <em>"${enQuery}"</em></span>` : ''}</h4>
        <p class="muted small" style="margin-top:4px;">Selecciona qué deseas revisar en Radiopaedia.org${modality ? ` (filtrado por ${modality})` : ''}:</p>
      </div>
      <div class="result-actions">
        <a class="btn primary" href="${casesUrl}" target="_blank" rel="noopener">🩻 Ver Casos Clínicos ↗</a>
        <a class="btn secondary" href="${articlesUrl}" target="_blank" rel="noopener">📘 Ver Artículos ↗</a>
        <a class="btn secondary" href="${directArticleUrl}" target="_blank" rel="noopener">⚡ Artículo Directo ↗</a>
      </div>
    </div>
  `;
}

document.getElementById('btn-search').addEventListener('click', () => runSearch());
document.getElementById('search-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') runSearch();
});
document.querySelectorAll('.chip[data-q]').forEach(ch => {
  ch.addEventListener('click', () => {
    document.getElementById('search-input').value = ch.dataset.q;
    runSearch(ch.dataset.q);
  });
});

// ==================== OAUTH STATUS & EXCHANGE ====================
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
    dot.className = 'dot online';
    txt.textContent = 'Modo Web Público';
    clientIdEl.textContent = 'Modo estático público (sin Secret expuesto)';
    stateEl.textContent = 'Versión pública web activa (Flashcards, Apuntes, Quiz y Búsqueda listos)';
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
      log.textContent = 'Nota: El intercambio OAuth requiere el servidor Node.js local (npm start) para proteger el Client Secret.';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Modo estático público activo.';
  }
});

document.getElementById('btn-refresh-token').addEventListener('click', async () => {
  const log = document.getElementById('oauth-log');
  log.textContent = 'Refrescando token...';
  try {
    const res = await fetch('./api/oauth/refresh', { method: 'POST' });
    if (!res.ok && res.status === 404) {
      log.textContent = 'Nota: Disponible al ejecutar con servidor Node.js local (npm start).';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Modo estático público activo.';
  }
});

// Inicializar
updateStats();
renderCard();
loadQuiz();
renderNotesTopicsInExplorer();
refreshStatus();
